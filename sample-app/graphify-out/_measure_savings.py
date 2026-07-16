"""Measure real token savings across multiple graphify query types.

Baseline (raw): every src/ file concatenated with // FILE: headers - what
you'd stuff into an LLM to answer *any* question about the codebase.

Graphify: output of `graphify {query|explain|path} ...` for the same question.
Same tokenizer (cl100k_base) for both so ratios are apples-to-apples.
"""
from __future__ import annotations

import json
import subprocess
import sys
from pathlib import Path

import tiktoken

enc = tiktoken.get_encoding("cl100k_base")


def count_tokens(text: str) -> int:
    return len(enc.encode(text))


def concat_src(root: Path) -> str:
    parts: list[str] = []
    for f in sorted(root.rglob("*")):
        if not f.is_file():
            continue
        if f.suffix.lower() in {".png", ".jpg", ".jpeg", ".gif", ".ico", ".woff", ".woff2"}:
            continue
        rel = f.relative_to(root.parent).as_posix()
        try:
            body = f.read_text(encoding="utf-8")
        except UnicodeDecodeError:
            continue
        parts.append(f"// FILE: {rel}\n{body}\n")
    return "\n".join(parts)


def run_graphify(*args: str) -> str:
    result = subprocess.run(
        ["graphify", *args],
        cwd=Path.cwd(),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if result.returncode != 0:
        print(f"graphify {' '.join(args)} failed:", result.stderr, file=sys.stderr)
        sys.exit(1)
    return result.stdout


QUERIES = [
    {
        "id": "flow-form-to-api",
        "type": "query",
        "display": "how does creating a task flow from the form to the API?",
        "input": "How does creating a task flow from the form to the API?",
        "args": ["query", "How does creating a task flow from the form to the API?"],
    },
    {
        "id": "explain-taskcard",
        "type": "explain",
        "display": "explain TaskCard",
        "input": "TaskCard",
        "args": ["explain", "TaskCard"],
    },
    {
        "id": "path-form-to-api",
        "type": "path",
        "display": "shortest path: TaskForm -> tasksApi",
        "input": ["TaskForm", "tasksApi"],
        "args": ["path", "TaskForm", "tasksApi"],
    },
]


def main() -> None:
    src_root = Path("src")
    print("[baseline] concatenating src/...", flush=True)
    raw_context = concat_src(src_root)
    raw_tokens = count_tokens(raw_context)
    raw_files = len([p for p in src_root.rglob("*") if p.is_file()])
    print(
        f"           files: {raw_files}  chars: {len(raw_context):,}  tokens: {raw_tokens:,}",
        flush=True,
    )

    results = []
    for q in QUERIES:
        print(f"\n[query] {q['display']}", flush=True)
        out = run_graphify(*q["args"])
        gt = count_tokens(out)
        saved = raw_tokens - gt
        pct = (saved / raw_tokens * 100.0) if raw_tokens else 0.0
        ratio = (raw_tokens / gt) if gt else float("inf")
        print(
            f"        graphify tokens: {gt:,}  saved: {saved:,}  ({pct:.1f}%, {ratio:.1f}x)",
            flush=True,
        )
        results.append(
            {
                "id": q["id"],
                "type": q["type"],
                "input": q["input"],
                "display": q["display"],
                "output": out,
                "graphTokens": gt,
                "rawTokens": raw_tokens,
                "savedTokens": saved,
                "savedPercent": round(pct, 2),
                "ratio": round(ratio, 2),
            }
        )

    fixture = {
        "tokenizer": "cl100k_base",
        "tokenizerNote": (
            "cl100k_base (GPT-4/3.5) - approximation for Claude/Copilot; "
            "ratios generalise, absolute counts differ slightly."
        ),
        "sampleAppRoot": "sample-app/src",
        "rawBaseline": {
            "files": raw_files,
            "chars": len(raw_context),
            "tokens": raw_tokens,
            "description": "Every src/ file concatenated with // FILE: headers - naive full-context baseline.",
        },
        "rawFilesConcatenated": raw_context,
        "queries": results,
    }
    Path("graphify-out/sample-queries.json").write_text(
        json.dumps(fixture, indent=2, ensure_ascii=False), encoding="utf-8"
    )

    print("\n" + "=" * 64, flush=True)
    print(f"Raw baseline (all src/):  {raw_tokens:>7,} tokens", flush=True)
    for r in results:
        print(
            f"  {r['display']:<50} {r['graphTokens']:>6,} tokens  (-{r['savedPercent']}%, {r['ratio']}x)",
            flush=True,
        )
    print("=" * 64, flush=True)
    print("Saved fixture: graphify-out/sample-queries.json", flush=True)


if __name__ == "__main__":
    main()
