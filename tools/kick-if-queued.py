#!/usr/bin/env python3
"""Push one kick commit if, and only if, a render request is waiting.

Exit codes: 0 nothing queued (nothing pushed), 0 queued and kicked, 1 something went wrong.
One kick per run, never more: the workflow has a concurrency group, so a duplicate would only
queue behind the run this one starts.
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import time
import urllib.request

PROJECT = "fekratadbe2"
KEY = "AIzaSyD7KyDm3rINFj0S16TIyzPntr7DIvsfsVo"
BASE = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % PROJECT
REPO = "GeOrGeAdel84/GA-Private"
BRANCH = "main"
KICK_PATH = "devops/render-worker/.last-kick"


def log(msg):
    print(time.strftime("%H:%M:%S"), msg, flush=True)


def queued():
    url = BASE + "/renders?pageSize=100&key=" + KEY
    req = urllib.request.Request(url, headers={"User-Agent": "kick-if-queued"})
    with urllib.request.urlopen(req, timeout=30) as r:
        body = json.loads(r.read().decode())
    out = []
    for doc in body.get("documents") or []:
        fields = doc.get("fields") or {}
        status = (fields.get("status") or {}).get("stringValue")
        if status == "queued":
            out.append(doc["name"].rsplit("/", 1)[-1])
    return out


def git(cwd, *args, tok=None):
    env = dict(os.environ)
    cmd = ["git"] + list(args)
    if tok:
        import base64
        cmd = ["git", "-c",
               "http.extraHeader=Authorization: Basic " +
               base64.b64encode(("x-access-token:" + tok).encode()).decode()] + list(args)
    return subprocess.run(cmd, cwd=cwd, env=env, capture_output=True, text=True)


def main():
    waiting = queued()
    if not waiting:
        log("nothing queued - no kick")
        return 0
    log("queued: %s - kicking one run" % ", ".join(waiting))

    token_file = os.environ.get("GA_TOKEN_FILE")
    if not token_file or not os.path.exists(token_file):
        log("GA_TOKEN_FILE is not set or missing")
        return 1
    with open(token_file, encoding="utf-8") as f:
        tok = f.read().strip()

    work = tempfile.mkdtemp(prefix="ga-kick-")
    try:
        clone = os.path.join(work, "repo")
        r = git(work, "clone", "-q", "--depth", "1",
                "https://github.com/%s.git" % REPO, clone, tok=tok)
        if r.returncode != 0:
            log("clone failed: " + (r.stderr or r.stdout).strip()[:200])
            return 1
        git(clone, "config", "user.email", "kick@users.noreply.github.com")
        git(clone, "config", "user.name", "kick if queued")
        path = os.path.join(clone, KICK_PATH)
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "a", encoding="utf-8") as f:
            f.write("kick %s (%s)\n" % (time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
                                        ", ".join(waiting)))
        git(clone, "add", KICK_PATH)
        git(clone, "commit", "-q", "-m", "kick: a run for the queued request")
        r = git(clone, "push", "-q", "origin", BRANCH, tok=tok)
        if r.returncode != 0:
            git(clone, "pull", "-q", "--rebase", "origin", BRANCH, tok=tok)
            r = git(clone, "push", "-q", "origin", BRANCH, tok=tok)
        if r.returncode != 0:
            log("push failed: " + (r.stderr or r.stdout).strip()[:200])
            return 1
        log("kicked: one commit pushed for %s" % ", ".join(waiting))
        return 0
    finally:
        shutil.rmtree(work, ignore_errors=True)


if __name__ == "__main__":
    sys.exit(main())
