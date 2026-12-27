#!/usr/bin/env python3
"""One pass of the render loop, for a scheduled runner.

It claims at most one queued request, and only for a day it is allowed to build. The allowlist is
the guard that keeps a runner away from a real day nobody asked it to build: a queued document for
any other day is left exactly as it is, not refused and not marked failed. Every outcome for an
allowed day is written into the document — a refusal carries a reason a person can read, a failure
carries the error — so the button can never look alive and produce nothing. The exit code is
non-zero only when the document could not be written, so a red run always means something real.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import firestore
import poller
import worker

# Empty means every day. A gate can still be set with GA_RENDER_DAYS when a run must be kept away
# from real days, but the default is that a press always resolves: build it, or refuse it with a
# reason he can read.
ALLOWED = set(d.strip() for d in (os.environ.get("GA_RENDER_DAYS") or "").split(",") if d.strip())


def day_of(doc):
    if doc.get("dayId"):
        return str(doc["dayId"])
    try:
        return "day-%02d" % int(doc["day"])
    except (KeyError, TypeError, ValueError):
        return str(doc.get("id"))


def main():
    tok = worker.token()
    worker.ensure_clone(tok)
    queued = [d for d in firestore.list_renders() if str(d.get("status")) == "queued"]
    if not queued:
        print("no queued render")
        return 0
    queued.sort(key=lambda d: str(d.get("requestedAt") or ""))
    for doc in queued:
        day = day_of(doc)
        if ALLOWED and day not in ALLOWED:
            print("skipping %s (v%s): not one of the days this runner may build (%s)"
                  % (day, doc.get("version"), ",".join(sorted(ALLOWED))))
            continue
        print("claiming %s (v%s)" % (day, doc.get("version")))
        poller.process(doc, tok)
        after = firestore.get_render(doc["id"])
        state = str(after.get("status"))
        print("%s is now %s: %s" % (doc.get("id"), state, after.get("message")))
        if state in ("done", "failed"):
            return 0
        print("could not move %s out of %s" % (doc.get("id"), state))
        return 1
    print("nothing queued for a day this runner may build")
    return 0


if __name__ == "__main__":
    sys.exit(main())
