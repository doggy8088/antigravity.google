#!/usr/bin/env python3
"""Publish publish/ tree to doggy8088/antigravity.google via Git Data API.

The PAT embedded in publish/.git/config expired (push auth failed 2026-12-27),
so use the custom.github connector credential (classic PAT, public_repo)
through dynamic_credentials surrogate, same pattern as github_api.py.
Only blobs missing from the remote tree are uploaded; checkpointed for resume.
"""
import base64, json, os, subprocess, sys, time, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor

sys.path.insert(0, "/opt/muse/skills/custom-connector-setup/bin")
from dynamic_credentials import add_surrogate_to_request, read_json_response

BASE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(BASE, "..", ".."))
PUBLISH = os.path.join(ROOT, "publish")
REPO = "doggy8088/antigravity.google"
CHECKPOINT = os.path.join(BASE, "uploaded-blobs.json")
MESSAGE = "自動同步：2026-12-27 官方更新（新增 2 頁、更新 195 頁）"


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args):
        raise RuntimeError("redirect refused")


def req(method, path, payload=None, timeout=120):
    url = "https://api.github.com/" + path.lstrip("/")
    data = json.dumps(payload).encode() if payload is not None else None
    headers = {"Accept": "application/vnd.github+json",
               "X-GitHub-Api-Version": "2022-11-28"}
    if data:
        headers["Content-Type"] = "application/json"
    for attempt in range(6):
        r = urllib.request.Request(url, data=data, headers=headers, method=method)
        add_surrogate_to_request(r, "custom.github", allowed_hosts=["api.github.com"])
        try:
            with urllib.request.build_opener(NoRedirect()).open(r, timeout=timeout) as resp:
                return resp.status, read_json_response(resp)
        except urllib.error.HTTPError as e:
            body = e.read().decode("utf-8", "replace")
            if e.code in (403, 429, 500, 502, 503) and attempt < 5:
                wait = int(e.headers.get("Retry-After") or (5 * (attempt + 1)))
                print(f"  retry {method} {path} after {e.code}, wait {wait}s", flush=True)
                time.sleep(min(wait, 120))
                continue
            return e.code, body
        except Exception as e:
            if attempt < 5:
                print(f"  retry {method} {path} after {e}", flush=True)
                time.sleep(5 * (attempt + 1))
                continue
            raise


def main():
    # local tree: path -> (mode, blob sha)
    out = subprocess.run(["git", "-C", PUBLISH, "ls-tree", "-r", "HEAD"],
                         capture_output=True, text=True, check=True).stdout
    local = {}
    for line in out.splitlines():
        meta, path = line.split("\t", 1)
        mode, _type, sha = meta.split()
        local[path] = (mode, sha)
    print("local files", len(local), flush=True)

    status, ref = req("GET", f"/repos/{REPO}/git/ref/heads/main")
    assert status == 200, (status, ref)
    head_sha = ref["object"]["sha"]
    status, commit = req("GET", f"/repos/{REPO}/git/commits/{head_sha}")
    assert status == 200, (status, commit)
    base_tree = commit["tree"]["sha"]
    print("remote head", head_sha[:7], "base tree", base_tree[:7], flush=True)

    status, tree = req("GET", f"/repos/{REPO}/git/trees/{base_tree}?recursive=1")
    assert status == 200, (status, tree)
    assert not tree.get("truncated"), "remote tree truncated"
    remote = {e["path"]: e["sha"] for e in tree["tree"] if e["type"] == "blob"}
    print("remote files", len(remote), flush=True)

    changed = {p: v for p, v in local.items() if remote.get(p) != v[1]}
    deleted = [p for p in remote if p not in local]
    print("changed/new", len(changed), "deleted", len(deleted), flush=True)

    done = {}
    if os.path.exists(CHECKPOINT):
        done = json.load(open(CHECKPOINT))
    todo = [p for p in changed if done.get(p) != changed[p][1]]
    print("blobs to upload", len(todo), flush=True)

    def upload(path):
        data = open(os.path.join(PUBLISH, path), "rb").read()
        status, body = req("POST", f"/repos/{REPO}/git/blobs",
                           {"content": base64.b64encode(data).decode(),
                            "encoding": "base64"})
        if status != 201:
            return path, None, (status, str(body)[:200])
        return path, body["sha"], None

    uploaded = 0
    with ThreadPoolExecutor(4) as ex:
        for path, sha, err in ex.map(upload, todo):
            if err:
                print("FAIL", path, err, flush=True)
                json.dump(done, open(CHECKPOINT, "w"))
                sys.exit(1)
            assert sha == changed[path][1], (path, sha, changed[path][1])
            done[path] = sha
            uploaded += 1
            if uploaded % 100 == 0:
                print("uploaded", uploaded, "/", len(todo), flush=True)
                json.dump(done, open(CHECKPOINT, "w"))
    json.dump(done, open(CHECKPOINT, "w"))
    print("all blobs uploaded", uploaded, flush=True)

    entries = [{"path": p, "mode": m, "type": "blob", "sha": s}
               for p, (m, s) in sorted(changed.items())]
    entries += [{"path": p, "mode": "100644", "type": "blob", "sha": None}
                for p in sorted(deleted)]
    # create tree in chunks chained via base_tree to stay under API limits
    cur_tree = base_tree
    for i in range(0, len(entries), 300):
        chunk = entries[i:i + 300]
        status, body = req("POST", f"/repos/{REPO}/git/trees",
                           {"base_tree": cur_tree, "tree": chunk})
        assert status == 201, (status, str(body)[:300])
        cur_tree = body["sha"]
        print("tree chunk", i // 300 + 1, "->", cur_tree[:7], flush=True)

    status, body = req("POST", f"/repos/{REPO}/git/commits",
                       {"message": MESSAGE, "tree": cur_tree,
                        "parents": [head_sha]})
    assert status == 201, (status, str(body)[:300])
    new_commit = body["sha"]
    print("new commit", new_commit, flush=True)

    status, body = req("PATCH", f"/repos/{REPO}/git/refs/heads/main",
                       {"sha": new_commit, "force": False})
    assert status == 200, (status, str(body)[:300])
    print("ref updated to", new_commit[:7], flush=True)


if __name__ == "__main__":
    main()
