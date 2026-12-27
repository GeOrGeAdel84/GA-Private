#!/usr/bin/env python3
"""The narrow Firestore client the worker is allowed to be.

Rules on fekratadbe2 let an unauthenticated caller read renders/*, write status,
progress and message while a render is queued or running, and write the finished
status with its videoUrl, posterUrl, durationSec and sha256. Nothing else. This
module refuses to send a field outside that set, so a mistake here cannot turn into
a 403 that hides a real one.
"""
import json
import urllib.parse
import urllib.request

PROJECT = "fekratadbe2"
KEY = "AIzaSyD7KyDm3rINFj0S16TIyzPntr7DIvsfsVo"
BASE = "https://firestore.googleapis.com/v1/projects/%s/databases/(default)/documents" % PROJECT

PROGRESS_FIELDS = {"status", "progress", "message"}
DONE_FIELDS = {"status", "progress", "message", "videoUrl", "posterUrl", "durationSec", "sha256", "renderedAt"}
ALLOWED = PROGRESS_FIELDS | DONE_FIELDS


def _value(v):
    if v is None:
        return {"nullValue": None}
    if isinstance(v, bool):
        return {"booleanValue": v}
    if isinstance(v, int):
        return {"integerValue": str(v)}
    if isinstance(v, float):
        return {"doubleValue": v}
    return {"stringValue": str(v)}


def _decode(value):
    """One Firestore value to plain Python, however deep it nests."""
    if not isinstance(value, dict) or not value:
        return None
    kind, val = next(iter(value.items()))
    if kind == "integerValue":
        return int(val)
    if kind == "doubleValue":
        return float(val)
    if kind == "booleanValue":
        return bool(val)
    if kind == "nullValue":
        return None
    if kind == "mapValue":
        return {k: _decode(v) for k, v in (val.get("fields") or {}).items()}
    if kind == "arrayValue":
        return [_decode(v) for v in val.get("values") or []]
    return val


def _flat(doc):
    out = {"id": doc["name"].rsplit("/", 1)[-1]}
    for k, v in (doc.get("fields") or {}).items():
        out[k] = _decode(v)
    return out


def list_renders(timeout=30):
    url = BASE + "/renders?pageSize=100&key=" + KEY
    req = urllib.request.Request(url, headers={"User-Agent": "ga-render-worker"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        body = json.loads(r.read().decode())
    return [_flat(d) for d in body.get("documents") or []]


def get_render(doc_id, timeout=30):
    url = "%s/renders/%s?key=%s" % (BASE, doc_id, KEY)
    req = urllib.request.Request(url, headers={"User-Agent": "ga-render-worker"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return _flat(json.loads(r.read().decode()))


def patch(doc_id, fields, timeout=30):
    bad = set(fields) - ALLOWED
    if bad:
        raise RuntimeError("refusing to write fields outside the rules: %s" % sorted(bad))
    mask = "&".join("updateMask.fieldPaths=" + urllib.parse.quote(k) for k in fields)
    url = "%s/renders/%s?%s&key=%s" % (BASE, doc_id, mask, KEY)
    body = json.dumps({"fields": {k: _value(v) for k, v in fields.items()}}).encode()
    req = urllib.request.Request(url, data=body, method="PATCH",
                                 headers={"Content-Type": "application/json",
                                          "User-Agent": "ga-render-worker"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return _flat(json.loads(r.read().decode()))
