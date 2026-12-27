# render worker

The thing that turns a render request into a published film.

It reads a request, claims it, renders the picture from the request's own frame spec, muxes the
narration track onto it, pushes `v<version>-<hash8>.mp4` and its poster into
`channel/media/day-NN/`, and writes the status back so the page's poller sees it.

## Files
- `worker.py` — the picture half. Reads `renders.json` in this repo, claims a queued request,
  renders its frames to their holds into a silent 1080x1920 mp4 at 30 fps, publishes it and the
  poster, writes the row back. It does not draw panel screens, add a logo or carry audio.
- `poller.py` — the Firestore half. Lists `renders/*`, claims a queued document, renders the spec
  in `specs/<day-id>.json`, muxes its `audio` when the spec names one, publishes, then writes the
  document forward.
- `firestore.py` — the narrow client both use. It refuses to send a field the rules do not allow,
  so a mistake shows up here instead of as a 403 that hides a real one.
- `mux.py` — one-off mux of a day's picture with its track, used to prove the audio half.
- `specs/` — the picture spec per day: frames in film order, each with its url and hold, plus the
  narration track once one exists. A queued request with no spec here is left alone, not invented.

## Running it
    GA_TOKEN_FILE=/path/to/token python3 worker.py --once
    GA_TOKEN_FILE=/path/to/token python3 worker.py --loop 60
    GA_TOKEN_FILE=/path/to/token python3 poller.py
    python3 mux.py            # MUX_DAY=day-09 by default

`GA_WORK` sets the clone directory (default `/tmp/ga-render-work`). ffmpeg and ffprobe are expected
at `/opt/instinct/media/bin/`.

## Credentials
None are in this repo. The GitHub token arrives through `GA_TOKEN_FILE` and is never written to a
file here. The Firestore key in `firestore.py` is the public web key the page itself ships; the
rules on `fekratadbe2` allow it to read `renders/*` and to write only status, progress and message
on a queued or running document.

## What it does not do
It does not touch the day page, the plan grid or the published days. It never writes to a document
that already says done, and it never renders a request whose spec it does not have.

## The scheduled runner

`.github/workflows/render.yml` runs one tick of the loop every five minutes on a GitHub runner.
It holds no secrets: the push uses the token GitHub issues to the job, and the Firestore key is
the public web key the page ships. `ci.py` is that tick — it claims at most one queued request and
never touches a document that is not queued, so a day nobody pressed cannot be built.

The cost note lives in the workflow file itself, next to the cron it governs: a five-minute
schedule is ~8,640 billed minutes a month, which is free while this repo is public and about
$53 a month if it ever goes private. `*/30` brings it inside the free allowance.
