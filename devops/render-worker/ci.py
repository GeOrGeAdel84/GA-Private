#!/usr/bin/env python3
"""One pass of the render loop, for a scheduled runner.

It claims at most one queued request and nothing else. A document that is not queued is never
touched, so a day nobody pressed cannot be built. Every outcome is written into the document:
a refusal carries the reason a person can read, and a failure carries the error. The exit code is
non-zero only when the document could not be written, so a red run always means something real.
"""
import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
import firestore
import poller
import worker


def main():
    tok = worker.token()
    worker.ensure_clone(tok)
    docs = [d for d in firestore.list_renders() if str(d.get("status")) == "queued"]
    if not docs:
        print("no queued render")
        return 0
    docs.sort(key=lambda d: str(d.get("requestedAt") or ""))
    doc = docs[0]
    print("claiming %s (v%s)" % (doc.get("id"), doc.get("version")))
    poller.process(doc, tok)
    after = firestore.get_render(doc["id"])
    state = str(after.get("status"))
    print("%s is now %s: %s" % (doc.get("id"), state, after.get("message")))
    if state in ("done", "failed"):
        return 0
    print("could not move %s out of %s" % (doc.get("id"), state))
    return 1


if __name__ == "__main__":
    sys.exit(main())
