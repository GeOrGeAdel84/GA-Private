#!/usr/bin/env python3
"""Mux a narration track onto the picture cut from a day's frames.

The holds are quantised to whole frames at 30 fps and the encoder is told the exact
frame count, so the picture length is the frame sum and nothing is trimmed to the
audio. The track is copied in as AAC 192k.
"""
import json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import worker

DAY = os.environ.get("MUX_DAY", "day-09")
ROLES = [("01-hook",170),("02-problem",270),("03-iphone-one",576),("04-iphone-two",539),
         ("05-android",480),("06-cache",306),("07-cleaning",175),("08-idea",105),
         ("09-cta",85),("10-tease",152)]
BASE = "https://georgeadel84.github.io/GA-Private/channel/uploads/%s/frames/" % DAY
WAV = "/downloads/track-4864de28.wav"
OUT = "/tmp/mux-out"

os.makedirs(OUT, exist_ok=True)
listfile = os.path.join(OUT, "concat.txt")
total = sum(n for _, n in ROLES)
with open(listfile, "w") as f:
    for i, (role, n) in enumerate(ROLES):
        local = os.path.join(OUT, "f%02d.png" % i)
        if not os.path.exists(local):
            worker.download(BASE + role + ".png", local)
        f.write("file '%s'\n" % local)
        f.write("duration %.6f\n" % (n / worker.FPS))
    f.write("file '%s'\n" % os.path.join(OUT, "f%02d.png" % (len(ROLES) - 1)))

silent = os.path.join(OUT, "picture.mp4")
vf = ("scale=1080:1920:force_original_aspect_ratio=decrease,"
      "pad=1080:1920:(ow-iw)/2:(oh-ih)/2:color=black,fps=30,format=yuv420p")
worker.run([worker.FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
            "-f", "concat", "-safe", "0", "-i", listfile,
            "-vf", vf, "-r", "30", "-frames:v", str(total),
            "-c:v", "libx264", "-preset", "veryfast", "-crf", "20",
            "-movflags", "+faststart", "-an", silent])

final = os.path.join(OUT, "film.mp4")
worker.run([worker.FFMPEG, "-y", "-hide_banner", "-loglevel", "error",
            "-i", silent, "-i", WAV,
            "-map", "0:v:0", "-map", "1:a:0",
            "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000",
            "-movflags", "+faststart", final])

def probe(path):
    p = worker.run([worker.FFPROBE, "-v", "error", "-show_entries",
                    "format=duration,size:stream=codec_type,codec_name,width,height,nb_frames,duration,bit_rate,sample_rate,channels",
                    "-of", "json", path]).stdout
    return json.loads(p)

info = probe(final)
v = [s for s in info["streams"] if s["codec_type"] == "video"][0]
a = [s for s in info["streams"] if s["codec_type"] == "audio"][0]
summary = {
    "file": final, "bytes": int(info["format"]["size"]), "container_duration": float(info["format"]["duration"]),
    "frames": int(v["nb_frames"]), "expected_frames": total, "video_duration": float(v["duration"]),
    "audio_codec": a["codec_name"], "audio_bit_rate": int(a.get("bit_rate") or 0),
    "audio_sample_rate": int(a.get("sample_rate") or 0), "audio_channels": int(a.get("channels") or 0),
    "audio_duration": float(a["duration"]), "sha256": worker.sha256_of(final),
}
print(json.dumps(summary, indent=2))
