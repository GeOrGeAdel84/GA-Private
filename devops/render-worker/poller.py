#!/usr/bin/env python3
"""The Firestore half: claim a queued render, build the film from the request's own spec, write it back.

The request document is the source of truth. Its `spec` carries the picture and the narration:
  spec.frames = [{role, url, hold, sha256}]  one per segment, in segment order
  spec.audio  = {url, sha256, durationSec}   or null
Both empty is the state of every request today. A request with no frames or no audio reference is
refused with a readable message and marked failed; nothing is invented and nothing silent is shipped.

Only the fields the rules allow are written, and nothing is written to a document that says done.
"""
import argparse
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import firestore
import worker

FPS = 30


def log(msg):
    print(time.strftime("%H:%M:%S"), msg, flush=True)


class Unrenderable(Exception):
    """A request that cannot be built, with a reason a person can read."""


AR = "٠١٢٣٤٥٦٧٨٩"


def arabic_number(n):
    return "".join(AR[int(d)] if d.isdigit() else d for d in str(n))


def above(version):
    """Which film the page is showing while this request is held."""
    try:
        n = int(version)
    except (TypeError, ValueError):
        return ""
    if n <= 1:
        return ""
    return "الفيلم اللي فوق نسخة %s. " % arabic_number(n - 1)


def plan(spec):
    """Validate the request's spec and return (frames, audio)."""
    if not isinstance(spec, dict):
        raise Unrenderable("الطلب ده وصل من غير تفاصيل، فمفيش حاجة تتبني منه — اضغط جهّز تاني.")
    frames = spec.get("frames") or []
    if not frames:
        raise Unrenderable("مفيش صور منشورة لليوم ده لسه، فمفيش حاجة تتبني — انشر الصور الأول وبعدها اضغط جهّز تاني.")
    audio = spec.get("audio")
    if not audio or not audio.get("url"):
        # the narration for a day is recorded on the production side and published by us; a
        # missing reference is our gap, not his, so the message never asks him to record it.
        raise Unrenderable("اليوم ده لسه مش جاهز على المنصة — ناقصه التعليق الصوتي. "
                           "مش محتاج تعمل حاجة، هجهزه وأقولك.")
    out = []
    for i, fr in enumerate(frames):
        url = fr.get("url")
        if not url:
            raise Unrenderable("صورة من صور الفيديو مش موجودة، فالفيلم مش هيتعمل — جرّب تضغط جهّز تاني.")
        try:
            hold = float(fr.get("hold"))
        except (TypeError, ValueError):
            raise Unrenderable("مدة عرض صورة من الصور مش معروفة، فالفيلم مش هيتعمل — جرّب تضغط جهّز تاني.")
        if hold <= 0:
            raise Unrenderable("مدة عرض صورة من الصور صفر، فالفيلم مش هيتعمل — جرّب تضغط جهّز تاني.")
        role = fr.get("role") or "frame-%02d" % (i + 1)
        stills = fr.get("stills") or []
        if stills:
            # a role can travel as a run of stills, each held its own time, inside the role's
            # own window: that is how a keystroke sequence presses in time with the voice.
            run = []
            for j, st in enumerate(stills):
                surl = st.get("url")
                if not surl:
                    raise Unrenderable("صورة من صور الحركة مش موجودة، فالفيلم مش هيتعمل — "
                                       "جرّب تضغط جهّز تاني.")
                try:
                    shold = float(st.get("hold"))
                except (TypeError, ValueError):
                    raise Unrenderable("مدة صورة من صور الحركة مش معروفة، فالفيلم مش هيتعمل — "
                                       "جرّب تضغط جهّز تاني.")
                if shold <= 0:
                    raise Unrenderable("مدة صورة من صور الحركة صفر، فالفيلم مش هيتعمل — "
                                       "جرّب تضغط جهّز تاني.")
                run.append({"role": "%s-%02d" % (role, j + 1), "url": surl, "hold": shold,
                            "sha256": st.get("sha256")})
            total = round(sum(r["hold"] for r in run), 3)
            if abs(total - hold) > 0.01:
                raise Unrenderable("صور الحركة مدتها %s ثانية والمقطع مدته %s — مش هيتبني فيلم "
                                   "متظبط، جرّب تضغط جهّز تاني." % (total, hold))
            out.extend(run)
            continue
        out.append({"role": role, "url": url, "hold": hold, "sha256": fr.get("sha256")})
    return out, audio


CHANNEL_BASE = "https://georgeadel84.github.io/GA-Private/channel/"


def resolve(url):
    """A request may name a file relative to the channel page (uploads/day-NN/...)."""
    if not url:
        return url
    if "://" in url:
        return url
    return CHANNEL_BASE + str(url).lstrip("/")


def fetch(url, dest, expected_sha=None):
    worker.download(resolve(url), dest)
    if expected_sha:
        got = worker.sha256_of(dest)
        if got != expected_sha:
            raise Unrenderable("ملف من ملفات الفيديو اتغيّر بعد ما الطلب اتكتب، فمش هينفع نبنيه — جرّب تضغط جهّز تاني.")
    return dest


def assemble(frames, audio, outdir, progress=None):
    """Frames to a silent picture at their holds, then the narration muxed on top."""
    os.makedirs(outdir, exist_ok=True)
    listfile = os.path.join(outdir, "concat.txt")
    total = 0
    first = None
    with open(listfile, "w", encoding="utf-8") as f:
        for i, fr in enumerate(frames):
            local = fetch(fr["url"], os.path.join(outdir, "f%03d.img" % i), fr.get("sha256"))
            if first is None:
                first = local
            # half up, not banker's: a hold of exactly 136.5 frames is 137 frames of picture.
            # round() would take it to 136 and the film would come out a frame short.
            n = max(1, int(fr["hold"] * FPS + 0.5))
            total += n
            f.write("file '%s'\n" % local)
            f.write("duration %.6f\n" % (n / FPS))
        f.write("file '%s'\n" % os.path.join(outdir, "f%03d.img" % (len(frames) - 1)))
    if progress:
        progress(45, "الصور نزلت، بتبني الصورة")
    picture = os.path.join(outdir, "picture.mp4")
    vf = ("scale=%d:%d:force_original_aspect_ratio=decrease,"
          "pad=%d:%d:(ow-iw)/2:(oh-ih)/2:color=black,fps=%d,format=yuv420p"
          % (worker.W, worker.H, worker.W, worker.H, FPS))
    worker.run([worker.FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
                "-f", "concat", "-safe", "0", "-i", listfile, "-vf", vf, "-r", str(FPS),
                "-frames:v", str(total), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
                "-movflags", "+faststart", "-an", picture])
    if progress:
        progress(70, "الصورة جاهزة، بيتركّب الصوت")
    track = fetch(audio["url"], os.path.join(outdir, "track.wav"), audio.get("sha256"))
    final = os.path.join(outdir, "film.mp4")
    worker.run([worker.FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
                "-i", picture, "-i", track, "-map", "0:v:0", "-map", "1:a:0",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                "-movflags", "+faststart", final])
    poster = os.path.join(outdir, "poster.png")
    worker.run([worker.FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", first,
                "-frames:v", "1", "-vf", vf, poster])
    info = json.loads(worker.run([worker.FFPROBE, "-v", "error", "-show_entries",
                                  "format=duration:stream=codec_type,nb_frames,duration",
                                  "-of", "json", final]).stdout)
    v = [s for s in info["streams"] if s["codec_type"] == "video"][0]
    a = [s for s in info["streams"] if s["codec_type"] == "audio"][0]
    return {"film": final, "poster": poster, "frames": total,
            "picture_seconds": round(total / FPS, 6),
            "duration": float(info["format"]["duration"]),
            "encoded_frames": int(v.get("nb_frames") or 0),
            "audio_seconds": float(a.get("duration") or 0),
            "sha256": worker.sha256_of(final)}


def process(doc, tok):
    day_id = doc.get("dayId") or ("day-%02d" % int(doc["day"]))
    version = str(doc.get("version") or 1)
    spec = doc.get("spec") or {}

    def progress(pct, message):
        firestore.patch(doc["id"], {"status": "running", "progress": pct, "message": message})

    try:
        frames, audio = plan(spec)
    except Unrenderable as exc:
        firestore.patch(doc["id"], {"status": "failed", "message": (above(version) + str(exc))[:200]})
        log("refused %s: %s" % (doc["id"], exc))
        return False

    progress(5, "الريندر بدأ")
    log("claimed %s v%s (%d frames, audio %s)" % (doc["id"], version, len(frames), audio.get("url")))
    outdir = os.path.join(worker.WORK, ".poller", "%s-v%s" % (day_id, version))
    try:
        built = assemble(frames, audio, outdir, progress)
        h8 = built["sha256"][:8]
        rel_video = "media/%s/v%s-%s.mp4" % (day_id, version, h8)
        rel_poster = "media/%s/v%s-%s-poster.png" % (day_id, version, h8)
        worker.push_files([(built["film"], "channel/" + rel_video),
                           (built["poster"], "channel/" + rel_poster)], tok,
                          "media: %s v%s - %d frames, %.3fs, narration muxed"
                          % (day_id, version, built["frames"], built["duration"]))
        log("published %s" % rel_video)
        done = {"status": "done", "progress": 100, "message": "الفيديو جاهز",
                "videoUrl": rel_video, "posterUrl": rel_poster,
                "durationSec": round(built["duration"], 3), "sha256": built["sha256"],
                "renderedAt": time.strftime("%Y-%m-%dT%H:%M:%S%z")}
        try:
            firestore.patch(doc["id"], done)
        except Exception as exc:
            log("terminal write refused with the full set (%s), retrying with the media fields" % exc)
            firestore.patch(doc["id"], {k: done[k] for k in
                                        ("status", "videoUrl", "posterUrl", "durationSec", "sha256")})
        log("wrote done on %s" % doc["id"])

        data = worker.read_renders()
        worker.set_row(data, {"dayId": day_id, "version": version, "status": "done", "progress": 100,
                              "message": "rendered by the poller", "videoUrl": rel_video,
                              "posterUrl": rel_poster, "durationSec": round(built["duration"], 3),
                              "frames": built["frames"], "sha256": built["sha256"]})
        worker.push_renders(data, tok, "render: %s v%s done" % (day_id, version))
        return True
    except Exception as exc:
        log("failed on %s: %s" % (doc["id"], exc))
        try:
            firestore.patch(doc["id"], {"status": "failed", "message": (above(version) +
                "حصلت مشكلة وأنا ببني الفيديو، ف الطلب وقف. جرّب تضغط جهّز تاني، ولو اتكررت قوللي.")[:200]})
        except Exception as inner:
            log("could not write failed: %s" % inner)
        return False


def once(tok):
    for doc in firestore.list_renders():
        if str(doc.get("status")) == "queued":
            return process(doc, tok)
    log("nothing queued")
    return False


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dry-run", metavar="SPEC_JSON",
                    help="validate and build a spec locally; no Firestore, no push")
    args = ap.parse_args()
    if args.dry_run:
        with open(args.dry_run, encoding="utf-8") as f:
            spec = json.load(f)
        try:
            frames, audio = plan(spec)
        except Unrenderable as exc:
            print(json.dumps({"refused": str(exc)}, ensure_ascii=False, indent=2))
            return
        built = assemble(frames, audio, "/tmp/poller-dry")
        print(json.dumps(built, indent=2))
        return
    tok = worker.token()
    worker.ensure_clone(tok)
    once(tok)


if __name__ == "__main__":
    main()
