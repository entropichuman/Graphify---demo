"""Live-demo rebuild: re-runs AST extraction (cached for unchanged files),
rebuilds the graph, reapplies existing community labels, exports the new
HTML, copies fresh outputs into the presentation harness, and prints a diff.
Roughly 2 seconds on the sample-app."""
from __future__ import annotations

import json
import shutil
import subprocess
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

# Where to sync the fresh outputs so the presentation UI reflects them.
# Path is relative to sample-app/ (this script's cwd at runtime).
HARNESS_FIXTURES = Path("../presentation/src/data/sample-app-fixtures")
HARNESS_PUBLIC = Path("../presentation/public")


def run(script: str) -> None:
    print(f"\n>>> {script}", flush=True)
    r = subprocess.run([sys.executable, f"graphify-out/{script}"], check=False)
    if r.returncode != 0:
        print(f"    FAILED with exit {r.returncode}", flush=True)
        sys.exit(r.returncode)


def snapshot_graph() -> tuple[int, int, set[str]]:
    p = Path("graphify-out/graph.json")
    if not p.exists():
        return 0, 0, set()
    g = json.loads(p.read_text(encoding="utf-8"))
    nodes = g.get("nodes", [])
    edges = g.get("edges") or g.get("links") or []
    return len(nodes), len(edges), {str(n["id"]) for n in nodes}


def sync_to_harness() -> None:
    """Copy fresh graphify outputs into the presentation harness so the UI
    picks them up. Silently no-ops if the harness folder doesn't exist."""
    if not HARNESS_FIXTURES.exists():
        print("\n(harness not found - skipping sync)", flush=True)
        return
    copies = [
        ("graphify-out/graph.json", HARNESS_FIXTURES / "graph.json"),
        ("graphify-out/GRAPH_REPORT.md", HARNESS_FIXTURES / "GRAPH_REPORT.md"),
        ("graphify-out/graph.html", HARNESS_PUBLIC / "graph.html"),
    ]
    print("\n>>> syncing to presentation harness", flush=True)
    for src, dst in copies:
        s = Path(src)
        if not s.exists():
            print(f"  skip {src} (not present)", flush=True)
            continue
        dst.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(s, dst)
        print(f"  copied {src} -> {dst.as_posix()}", flush=True)


def main() -> None:
    print("=" * 60, flush=True)
    print("Live-demo rebuild", flush=True)
    print("=" * 60, flush=True)

    before_n, before_e, before_ids = snapshot_graph()
    print(f"BEFORE: {before_n} nodes, {before_e} edges", flush=True)

    run("_run_detect.py")
    run("_run_ast.py")
    run("_run_semantic_empty.py")
    run("_merge_extract.py")
    run("_run_build.py")
    # Reapply the labels you chose earlier (edit _run_label.py if you add
    # or want to rename communities).
    run("_run_label.py")

    # Regenerate the interactive HTML so the harness iframe reloads a fresh
    # copy. graphify's own CLI does this deterministically.
    print("\n>>> graphify export html", flush=True)
    r = subprocess.run(["graphify", "export", "html"], check=False)
    if r.returncode != 0:
        print(f"    graphify export html FAILED (exit {r.returncode}) - HTML not refreshed", flush=True)

    sync_to_harness()

    after_n, after_e, after_ids = snapshot_graph()
    added = sorted(after_ids - before_ids)
    removed = sorted(before_ids - after_ids)

    print("\n" + "=" * 60, flush=True)
    print("Rebuild complete. Refresh the browser (or the Graph tab's Reload button).", flush=True)
    print(f"AFTER:  {after_n} nodes, {after_e} edges  "
          f"(\u0394 nodes {after_n - before_n:+d}, \u0394 edges {after_e - before_e:+d})",
          flush=True)
    if added:
        print(f"\nNEW nodes ({len(added)}):", flush=True)
        for nid in added[:20]:
            print(f"  + {nid}", flush=True)
        if len(added) > 20:
            print(f"  ... and {len(added) - 20} more", flush=True)
    if removed:
        print(f"\nREMOVED nodes ({len(removed)}):", flush=True)
        for nid in removed[:20]:
            print(f"  - {nid}", flush=True)


if __name__ == "__main__":
    main()
