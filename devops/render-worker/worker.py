#!/usr/bin/env python3
"""GA-RTR/GA channel render worker — the picture half.

Reads a render request from renders.json in the channel repo, claims it, renders the
request's frames to their holds into a silent 1080x1920 mp4, publishes the film and its
poster into channel/media/day-NN/, and writes the status row back into renders.json so
the page's own poller sees it.

What this does NOT do, on purpose: it does not draw panel screens, it does not add a
logo overlay, and it does not carry audio. Those belong to the video agent's renderer
and to the narration step. A request whose frames carry no url is skipped rather than
invented.

Usage:
  GA_TOKEN_FILE=/path/to/token python3 worker.py --once
  GA_TOKEN_FILE=/path/to/token python3 worker.py --loop 60
"""
import argparse
import base64
import hashlib
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.request

REPO = "GeOrGeAdel84/GA-Private"
BRANCH = "main"
WORK = os.environ.get("GA_WORK", "/tmp/ga-render-work")
FFMPEG = os.environ.get("GA_FFMPEG", "/opt/instinct/media/bin/ffmpeg")
FFPROBE = os.environ.get("GA_FFPROBE", "/opt/instinct/media/bin/ffprobe")
W, H, FPS = 1080, 1920, 30


def log(msg):
    print(time.strftime("%H:%M:%S"), msg, flush=True)


def run(cmd, cwd=None, check=True):
    p = subprocess.run(cmd, cwd=cwd, capture_output=True, text=True)
    if check and p.returncode != 0:
        raise RuntimeError("command failed: %s\n%s\n%s" % (" ".join(cmd), p.stdout[-2000:], p.stderr[-2000:]))
    return p


def token():
    path = os.environ.get("GA_TOKEN_FILE")
    if not path or not os.path.exists(path):
        raise SystemExit("GA_TOKEN_FILE is not set or missing")
    with open(path) as f:
        t = f.read().strip()
    if not t:
        raise SystemExit("empty token file")
    return t


def auth_header(tok):
    raw = ("x-access-token:" + tok).encode()
    return "Authorization: Basic " + base64.b64encode(raw).decode()


def git(*args, tok=None, cwd=WORK, check=True):
    """The clone carries its own user config; the auth header is set once in the repo
    config by set_auth(), never passed on the command line as well (git rejects a
    duplicated Authorization header with a 400)."""
    cmd = ["git"]
    cmd += list(args)
    return run(cmd, cwd=cwd, check=check)


def set_auth(tok):
    run(["git", "config", "user.email", "worker@local"], cwd=WORK)
    run(["git", "config", "user.name", "render-worker"], cwd=WORK)
    run(["git", "config", "http.extraHeader", auth_header(tok)], cwd=WORK)


def ensure_clone(tok):
    if not os.path.isdir(os.path.join(WORK, ".git")):
        if os.path.isdir(WORK):
            shutil.rmtree(WORK)
        os.makedirs(os.path.dirname(WORK), exist_ok=True)
        url = "https://github.com/%s.git" % REPO
        run(["git", "clone", "-q", url, WORK])
        set_auth(tok)
    else:
        set_auth(tok)
        git("pull", "-q", "--rebase", "origin", BRANCH, tok=tok, check=False)


def read_renders():
    with open(os.path.join(WORK, "renders.json"), encoding="utf-8") as f:
        return json.load(f)


def push_renders(data, tok, note):
    """Write renders.json, commit and push. Rebase and retry if someone else moved it."""
    path = os.path.join(WORK, "renders.json")
    data["updatedAt"] = time.strftime("%Y-%m-%dT%H:%M:%S%z")
    for attempt in range(4):
        with open(path, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=2)
            f.write("\n")
        git("add", "renders.json", tok=tok)
        git("commit", "-q", "-m", note, tok=tok, check=False)
        p = git("push", "-q", "origin", BRANCH, tok=tok, check=False)
        if p.returncode == 0:
            return True
        log("push rejected, rebasing (attempt %d)" % (attempt + 1))
        git("pull", "-q", "--rebase", "origin", BRANCH, tok=tok, check=False)
        data = read_renders()
        data["updatedAt"] = time.strftime("%Y-%m-%dT%H:%M:%S%z")
    raise RuntimeError("could not push renders.json")


def push_files(files, tok, note):
    for src, rel in files:
        dst = os.path.join(WORK, rel)
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        shutil.copyfile(src, dst)
    git("add", "-A", *[rel for _, rel in files], tok=tok)
    git("commit", "-q", "-m", note, tok=tok, check=False)
    p = git("push", "-q", "origin", BRANCH, tok=tok, check=False)
    if p.returncode != 0:
        git("pull", "-q", "--rebase", "origin", BRANCH, tok=tok, check=False)
        p = git("push", "-q", "origin", BRANCH, tok=tok)
    return p.returncode == 0


def download(url, dest):
    req = urllib.request.Request(url, headers={"User-Agent": "ga-render-worker"})
    with urllib.request.urlopen(req, timeout=60) as r, open(dest, "wb") as f:
        shutil.copyfileobj(r, f)
    return dest


def sha256_of(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def expand_frames(req):
    """A request's frames in film order. A typing segment travels as a stills run:
    every still with its own hold. Anything without a url is refused, not invented."""
    out = []
    for fr in req.get("frames") or []:
        stills = fr.get("stills") or []
        if stills:
            for st in stills:
                if not st.get("url"):
                    raise RuntimeError("stills entry without url in %s" % fr.get("role"))
                out.append({"role": fr.get("role"), "url": st["url"], "hold": float(st.get("hold") or 0)})
        else:
            if not fr.get("url"):
                raise RuntimeError("frame without url: %s" % fr.get("role"))
            out.append({"role": fr.get("role"), "url": fr["url"], "hold": float(fr.get("hold") or 0)})
    for f in out:
        if f["hold"] <= 0:
            raise RuntimeError("frame with no hold: %s" % f["role"])
    return out


def render_picture(req, outdir):
    """Frames to a silent 1080x1920 film at their holds, frame-exact.

    A hold is quantised to whole frames at 30 fps and the encoded length is the sum of
    those frame counts, so the picture can never drift from the holds by more than half
    a frame per segment. The final trim makes the container length match to the frame.
    """
    frames = expand_frames(req)
    os.makedirs(outdir, exist_ok=True)
    listfile = os.path.join(outdir, "concat.txt")
    first = None
    total_frames = 0
    with open(listfile, "w", encoding="utf-8") as f:
        for i, fr in enumerate(frames):
            local = os.path.join(outdir, "f%03d.img" % i)
            download(fr["url"], local)
            if first is None:
                first = local
            n = max(1, int(round(fr["hold"] * FPS)))
            total_frames += n
            f.write("file '%s'\n" % local)
            f.write("duration %.6f\n" % (n / FPS))
        f.write("file '%s'\n" % os.path.join(outdir, "f%03d.img" % (len(frames) - 1)))
    planned = round(total_frames / FPS, 3)
    out = os.path.join(outdir, "film.mp4")
    vf = ("scale=%d:%d:force_original_aspect_ratio=decrease,"
          "pad=%d:%d:(ow-iw)/2:(oh-ih)/2:color=black,fps=%d,format=yuv420p" % (W, H, W, H, FPS))
    run([FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
         "-f", "concat", "-safe", "0", "-i", listfile,
         "-vf", vf, "-r", str(FPS), "-frames:v", str(total_frames),
         "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
         "-movflags", "+faststart", "-an", out])
    probe = run([FFPROBE, "-v", "error", "-show_entries", "format=duration",
                 "-of", "default=nw=1:nk=1", out]).stdout.strip()
    poster = os.path.join(outdir, "poster.png")
    run([FFMPEG, "-y", "-hide_banner", "-loglevel", "error", "-i", first, "-frames:v", "1",
         "-vf", "scale=%d:%d:force_original_aspect_ratio=decrease,pad=%d:%d:(ow-iw)/2:(oh-ih)/2:color=black" % (W, H, W, H),
         poster])
    return {"film": out, "poster": poster, "planned": planned, "actual": float(probe),
            "frames": len(frames), "encoded_frames": total_frames, "sha256": sha256_of(out)}


def find_request(data):
    for req in data.get("requests") or []:
        if str(req.get("status")) == "queued":
            return req
    return None


def set_row(data, row):
    rows = data.setdefault("renders", [])
    for i, r in enumerate(rows):
        if r.get("dayId") == row.get("dayId") and str(r.get("version")) == str(row.get("version")):
            rows[i] = row
            return
    rows.append(row)


def process_one(tok, data, req):
    day_id = req["dayId"]
    version = str(req.get("version"))
    row = {"dayId": day_id, "version": version, "status": "running", "progress": 5,
           "message": "claimed by the render worker", "renderedAt": None}
    set_row(data, row)
    push_renders(data, tok, "render: claim %s v%s" % (day_id, version))
    log("claimed %s v%s" % (day_id, version))

    try:
        outdir = os.path.join(WORK, ".render", "%s-v%s" % (day_id, version))
        if os.path.isdir(outdir):
            shutil.rmtree(outdir)
        res = render_picture(req, outdir)
        log("rendered %d frames, planned %.3fs, encoded %.3fs" % (res["frames"], res["planned"], res["actual"]))
        if abs(res["actual"] - res["planned"]) > 0.15:
            raise RuntimeError("encoded length %.3f does not match the holds %.3f" % (res["actual"], res["planned"]))

        short = res["sha256"][:8]
        media_rel = "channel/media/%s/v%s-%s.mp4" % (day_id, version, short)
        poster_rel = "channel/media/%s/v%s-%s-poster.png" % (day_id, version, short)
        push_files([(res["film"], media_rel), (res["poster"], poster_rel)], tok,
                   "render: publish %s v%s (%d frames, %.3fs)" % (day_id, version, res["frames"], res["actual"]))

        data = read_renders()
        for r in data.get("requests") or []:
            if r.get("dayId") == day_id and str(r.get("version")) == version:
                r["status"] = "done"
        done = {"dayId": day_id, "version": version, "status": "done", "progress": 100,
                "message": "the picture is on the page — silent, no logo, no drawn screens",
                "videoUrl": media_rel.replace("channel/", "", 1), "posterUrl": poster_rel.replace("channel/", "", 1),
                "durationSec": round(res["actual"], 3), "sha256": res["sha256"],
                "renderedAt": time.strftime("%Y-%m-%dT%H:%M:%S+02:00")}
        set_row(data, done)
        push_renders(data, tok, "render: done %s v%s" % (day_id, version))
        log("done %s v%s -> %s" % (day_id, version, media_rel))
        return True
    except Exception as e:
        data = read_renders()
        set_row(data, {"dayId": day_id, "version": version, "status": "failed", "progress": 0,
                       "message": str(e)[:300], "error": str(e)[:300],
                       "renderedAt": time.strftime("%Y-%m-%dT%H:%M:%S+02:00")})
        push_renders(data, tok, "render: failed %s v%s" % (day_id, version))
        log("failed %s v%s: %s" % (day_id, version, e))
        return False


def once():
    tok = token()
    ensure_clone(tok)
    data = read_renders()
    req = find_request(data)
    if not req:
        log("no queued request")
        return 0
    return 0 if process_one(tok, data, req) else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--once", action="store_true")
    ap.add_argument("--loop", type=int, default=0)
    a = ap.parse_args()
    if a.once:
        return once()
    if a.loop:
        while True:
            try:
                once()
            except Exception as e:
                log("cycle error: %s" % e)
            time.sleep(a.loop)
    ap.print_help()
    return 2


if __name__ == "__main__":
    sys.exit(main())
