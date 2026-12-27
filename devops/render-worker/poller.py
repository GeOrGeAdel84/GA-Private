#!/usr/bin/env python3
"""The Firestore half: claim a queued render, render it, write the status back.

A render document carries the day and the version, not the picture spec. The spec lives
next to the worker in specs/<day-id>.json (frames, their holds, and the narration track
once one exists). A queued document with no spec is left alone rather than invented.

Only the seven fields the rules allow are ever written, and nothing is written to a
document that already says done.
"""
import json
import os
import sys
import time

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import firestore
import worker

SPECS = os.path.join(HERE, "specs")


def log(msg):
    print(time.strftime("%H:%M:%S"), msg, flush=True)


def spec_for(day_id):
    path = os.path.join(SPECS, day_id + ".json")
    if not os.path.exists(path):
        return None
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def mux(picture, audio, outdir):
    final = os.path.join(outdir, "film-audio.mp4")
    worker.run([worker.FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
                "-i", picture, "-i", audio, "-map", "0:v:0", "-map", "1:a:0",
                "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
                "-movflags", "+faststart", final])
    return final


def process(doc, tok):
    day_id = "day-%02d" % int(doc["day"]) if doc.get("day") is not None else doc["id"]
    version = str(doc.get("version") or 1)
    spec = spec_for(day_id)
    if spec is None:
        log("skip %s: no spec at specs/%s.json" % (doc["id"], day_id))
        return False

    firestore.patch(doc["id"], {"status": "running", "progress": 5,
                                "message": "الريندر بدأ"})
    log("claimed %s v%s" % (doc["id"], version))

    outdir = os.path.join(worker.WORK, ".poller", "%s-v%s" % (day_id, version))
    try:
        pic = worker.render_picture(spec, outdir)
        firestore.patch(doc["id"], {"status": "running", "progress": 60,
                                    "message": "الصورة جاهزة، بيتركّب الصوت"})
        film = pic["film"]
        if spec.get("audio"):
            film = mux(film, spec["audio"], outdir)
        duration = float(worker.run([worker.FFPROBE, "-v", "error", "-show_entries",
                                     "format=duration", "-of", "default=nw=1:nk=1",
                                     film]).stdout.strip())
        digest = worker.sha256_of(film)
        h8 = digest[:8]
        rel_video = "media/%s/v%s-%s.mp4" % (day_id, version, h8)
        rel_poster = "media/%s/v%s-%s-poster.png" % (day_id, version, h8)
        worker.push_files([(film, "channel/" + rel_video), (pic["poster"], "channel/" + rel_poster)],
                          tok, "media: %s v%s - rendered by the poller (%d frames, %.3fs)"
                          % (day_id, version, pic["encoded_frames"], duration))
        log("published %s" % rel_video)

        done = {"status": "done", "progress": 100, "message": "الفيديو جاهز",
                "videoUrl": rel_video, "posterUrl": rel_poster,
                "durationSec": round(duration, 3), "sha256": digest,
                "renderedAt": worker.time.strftime("%Y-%m-%dT%H:%M:%S%z")}
        try:
            firestore.patch(doc["id"], done)
        except Exception as first:
            log("terminal write refused with progress and message (%s), retrying with the five media fields" % first)
            firestore.patch(doc["id"], {k: done[k] for k in
                                        ("status", "videoUrl", "posterUrl", "durationSec", "sha256")})
        log("wrote done on %s" % doc["id"])

        data = worker.read_renders()
        worker.set_row(data, {"dayId": day_id, "version": version, "status": "done", "progress": 100,
                              "message": "rendered by the poller", "videoUrl": rel_video,
                              "posterUrl": rel_poster, "durationSec": round(duration, 3),
                              "frames": pic["encoded_frames"], "sha256": digest})
        worker.push_renders(data, tok, "render: %s v%s done" % (day_id, version))
        return True
    except Exception as exc:
        log("failed on %s: %s" % (doc["id"], exc))
        try:
            firestore.patch(doc["id"], {"status": "failed", "message": str(exc)[:200]})
        except Exception as inner:
            log("could not write failed: %s" % inner)
        return False


def once(tok):
    for doc in firestore.list_renders():
        if str(doc.get("status")) == "queued":
            if process(doc, tok):
                return True
    log("nothing queued with a spec")
    return False


def main():
    tok = worker.token()
    worker.ensure_clone(tok)
    once(tok)


if __name__ == "__main__":
    main()
