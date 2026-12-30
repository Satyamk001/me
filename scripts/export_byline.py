"""Run from the research project's Python environment.

python scripts/export_byline.py PATH_TO_RESEARCH_PROJECT
"""
import json
from pathlib import Path
import sys

import yaml


def export(project: Path) -> None:
    sys.path.insert(0, str(project))
    from kb.evals.metrics import run_benchmark_variants

    fixture = project / "evals/golden_benchmark.yaml"
    suite = yaml.safe_load(fixture.read_text(encoding="utf-8"))
    result = run_benchmark_variants(fixture)
    if suite["k"] != 5:
        raise ValueError("The portfolio compares the first five results.")

    # The offline runner also returns fixed judge pass rates. Only export
    # measurements derived from ranked passage IDs and relevance labels.
    methods = []
    for name, scores in result["variants_summary"].items():
        cases = [row for row in result["case_results"] if row["variant"] == name]
        methods.append({
            "id": name,
            "recall": scores["recall_at_5"],
            "mrr": scores["mrr"],
            "rankings": {row["case_id"]: row["retrieved_ids"] for row in cases},
        })
    report = {
        "suite": result["suite_name"],
        "passages": len(suite["corpus"]),
        "questions": [
            {"id": case["case_id"], "question": case["question"], "expected": case["expected_passage_ids"]}
            for case in suite["cases"]
        ],
        "methods": methods,
    }
    output = Path(__file__).resolve().parents[1] / "src/data/bylineBenchmark.json"
    output.write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    export(Path(sys.argv[1]).resolve())
