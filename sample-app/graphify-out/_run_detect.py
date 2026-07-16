import json
from pathlib import Path
from graphify.detect import detect

result = detect(Path("."))
Path("graphify-out/.graphify_detect.json").write_text(
    json.dumps(result, ensure_ascii=False), encoding="utf-8"
)
print("total_files:", result.get("total_files"))
print("total_words:", result.get("total_words"))
for k, v in result.get("files", {}).items():
    print(f"  {k}: {len(v)} files")
