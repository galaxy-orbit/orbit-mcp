#!/usr/bin/env python3
"""Refresh orbit-mcp.mcpb from the repo, optionally pruning the dependency tree.

The Smithery listing does not read npm: it serves this hand-packaged bundle, and the 2026-10-02
E2E rerun showed what a stale bundle costs — it still carried the 0.4.0 schema (required:
["id"] with no `symbol`) while the skill that routes to the server had moved on, so every
documented `{ symbol }` call was rejected by the harness.

Two modes:

  refresh (default)  every repo-owned entry is taken from the checkout; the packaged dependency
                     tree is kept byte-identical.
  --slim             additionally drops node_modules/**. bun inlines the runtime dependencies into
                     dist/cli.js, so the tree is dead weight: the extract was 45 MB and the upload
                     to Smithery timed out twice at that size. Before the slim bundle replaces the
                     previous one, dist/cli.js is executed in a temporary extraction and must answer
                     initialize + tools/list; a bundle that cannot serve is never written.

Test files (*.test.ts / *.test.js) never ship in the bundle: they are repo-only contract tests
that read the installed packages. A pending changeset is accepted as the release state — the
manifest may name the next patch of package.json while the changeset still waits for CI to run
`changeset version` (the publish workflow refreshes the bundle right after that step, so the
committed bundle always carries the released package.json and dist).

Usage: python3 scripts/refresh-bundle.py [--slim]
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile
import zipfile

BUNDLE = "orbit-mcp.mcpb"
KEEP_PREFIXES = ("node_modules/",)
# Test files stay in the repo but never ship in the bundle: they import the installed
# @galaxy-stack packages to generate the surface, so a slim bundle cannot run them.
TEST_SUFFIXES = (".test.ts", ".test.tsx", ".test.js", ".test.mjs")
# Repo-owned files that must ship in the bundle even if the previous bundle predates them.
ADDITIONS = ("LICENSE", "tsconfig.build.json")


def entries_to_refresh(names):
    refreshed, dropped = [], []
    for name in names:
        if name.startswith(KEEP_PREFIXES) or name.endswith("/"):
            continue
        if name.endswith(TEST_SUFFIXES) or "/__tests__/" in name:
            dropped.append(name)
            continue
        (refreshed if os.path.exists(name) else dropped).append(name)
    return refreshed, dropped


def verify(entries):
    """Run the candidate cli.js in a throwaway extraction; it must answer a handshake."""
    with tempfile.TemporaryDirectory() as tmp:
        for name, payload in entries.items():
            target = os.path.join(tmp, name)
            os.makedirs(os.path.dirname(target), exist_ok=True)
            with open(target, "wb") as handle:
                handle.write(payload)
        script = (
            "const {spawn}=require('child_process');"
            "const c=spawn('node',['" + os.path.join(tmp, "dist/cli.js").replace("'", "") + "'],{stdio:['pipe','pipe','pipe']});"
            "let o='';c.stdout.on('data',d=>o+=d);"
            "c.stdin.write(JSON.stringify({jsonrpc:'2.0',id:1,method:'initialize',params:{protocolVersion:'2025-03-26',capabilities:{},clientInfo:{name:'verify',version:'1'}}})+'\\n');"
            "setTimeout(()=>c.stdin.write(JSON.stringify({jsonrpc:'2.0',id:2,method:'tools/list',params:{}})+'\\n'),600);"
            "setTimeout(()=>{c.kill('SIGKILL');"
            "const m=o.split('\\n').filter(Boolean).map(l=>{try{return JSON.parse(l)}catch{return null}}).filter(Boolean);"
            "const init=m.find(x=>x.id===1);const tools=m.find(x=>x.id===2);"
            "console.log(JSON.stringify({version:init?.result?.serverInfo?.version,tools:(tools?.result?.tools??[]).length}))},5000);"
        )
        result = subprocess.run(["node", "-e", script], capture_output=True, text=True, timeout=60)
        print("  verification:", (result.stdout or result.stderr).strip()[:120])
        payload = json.loads(result.stdout or "{}")
        if not payload.get("version") or not payload.get("tools"):
            raise SystemExit("slim bundle failed verification; the previous bundle is untouched")
        return payload


def pkg_name():
    return json.load(open("package.json"))["name"]


def bump_patch(version):
    parts = version.split(".")
    if len(parts) != 3 or not all(part.isdigit() for part in parts):
        return None
    return "%s.%s.%d" % (parts[0], parts[1], int(parts[2]) + 1)


def main():
    if not os.path.exists(BUNDLE):
        sys.exit("no bundle to refresh: " + BUNDLE)
    slim = "--slim" in sys.argv
    manifest = json.load(open("manifest.json"))
    package_version = json.load(open("package.json"))["version"]
    version = manifest["version"]
    if version != package_version:
        # A changesets release bumps package.json only when CI runs `changeset version`; the
        # bundle manifest is bumped by hand beforehand. Accept exactly the pending-release state
        # (manifest is the next patch of package.json and a changeset for this package exists).
        expected_next = bump_patch(package_version)
        pending = [
            name for name in os.listdir(".changeset")
            if name.endswith(".md") and pkg_name() in open(os.path.join(".changeset", name)).read()
        ]
        if version != expected_next or not pending:
            sys.exit("manifest version %s does not match package.json %s" % (version, package_version))
        print("  pending release: manifest %s, package.json %s (%s)" % (version, package_version, ", ".join(sorted(pending))))
    source = zipfile.ZipFile(BUNDLE)
    names = source.namelist()
    infos = {name: source.getinfo(name) for name in names}
    added = [name for name in ADDITIONS if name not in names and os.path.exists(name)]
    names = names + added
    refreshed, dropped = entries_to_refresh(names)
    candidate = {}
    for name in names:
        if name in dropped:
            continue
        if name.startswith(KEEP_PREFIXES) and slim:
            continue
        candidate[name] = open(name, "rb").read() if name in refreshed else source.read(name)
    source.close()
    if slim:
        candidate = {name: payload for name, payload in candidate.items() if not name.startswith(KEEP_PREFIXES)}
        print("slim verification before writing:")
        verify(candidate)
    tmp = BUNDLE + ".tmp"
    with zipfile.ZipFile(tmp, "w", zipfile.ZIP_DEFLATED) as target:
        for name in names:
            if name not in candidate:
                continue
            target.writestr(infos.get(name, name), candidate[name])
    shutil.move(tmp, BUNDLE)
    size = os.path.getsize(BUNDLE)
    print("bundle refreshed: %s (%.1f MB%s)" % (BUNDLE, size / 1e6, ", slim" if slim else ""))
    print("  version        : %s (manifest%s)" % (version, ", package.json agrees" if version == package_version else ", package.json %s pending changeset" % package_version))
    print("  refreshed      : %d entries from the repo" % len(refreshed))
    print("  added          : %s" % (", ".join(added) if added else "none"))
    print("  dropped        : %s" % (", ".join(dropped) if dropped else "none"))
    print("  dependency tree: %s" % ("pruned" if slim else "kept as packaged"))


if __name__ == "__main__":
    main()
