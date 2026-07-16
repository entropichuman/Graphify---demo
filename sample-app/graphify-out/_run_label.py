import json
from pathlib import Path

from graphify.build import build_from_json
from graphify.analyze import suggest_questions
from graphify.report import generate

extraction = json.loads(Path("graphify-out/.graphify_extract.json").read_text(encoding="utf-8"))
detection = json.loads(Path("graphify-out/.graphify_detect.json").read_text(encoding="utf-8"))
analysis = json.loads(Path("graphify-out/.graphify_analysis.json").read_text(encoding="utf-8"))

G = build_from_json(extraction, root=".", directed=False)
communities = {int(k): v for k, v in analysis["communities"].items()}
cohesion = {int(k): v for k, v in analysis["cohesion"].items()}
tokens = {"input": extraction.get("input_tokens", 0), "output": extraction.get("output_tokens", 0)}

# Edit this dict when you add/remove communities. Unknown community ids
# get an auto label; keep the ones that map to the ones we named.
labels = {
    0: "App tsconfig options",
    1: "API Layer (Client & Tasks)",
    2: "Node tsconfig options",
    3: "Task Display & Formatting",
    4: "Auth & App Shell",
    5: "Board, Form & Validation",
    6: "Dev Dependencies",
    7: "Runtime Dependencies & Scripts",
    8: "Lint Configuration",
    9: "Root TS Config",
    10: "Vite Config",
}
for cid in communities:
    labels.setdefault(cid, f"Community {cid}")

questions = suggest_questions(G, communities, labels)

report = generate(
    G, communities, cohesion, labels,
    analysis["gods"], analysis["surprises"], detection, tokens, ".",
    suggested_questions=questions,
)
Path("graphify-out/GRAPH_REPORT.md").write_text(report, encoding="utf-8")
Path("graphify-out/.graphify_labels.json").write_text(
    json.dumps({str(k): v for k, v in labels.items()}, ensure_ascii=False),
    encoding="utf-8",
)
print("Report updated with community labels")
