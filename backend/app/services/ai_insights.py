from __future__ import annotations
import os
from typing import Any, Dict, List, Optional
import ollama
from app.schemas import DatasetOverview

_client: Optional[ollama.Client] = None


def _get_client() -> ollama.Client:
    global _client
    if _client is None:
        base_url = os.getenv("OLLAMA_BASE_URL", "http://localhost:11434")
        _client = ollama.Client(host=base_url)
    return _client


def _build_prompt(overview: DatasetOverview) -> str:
    lines = [
        f"## Dataset: {overview.filename}",
        f"**Shape:** {overview.row_count} rows × {overview.col_count} columns",
        f"**Numeric columns ({len(overview.numeric_cols)}):** {', '.join(overview.numeric_cols) or 'none'}",
        f"**Categorical columns ({len(overview.categorical_cols)}):** {', '.join(overview.categorical_cols) or 'none'}",
        "",
        "### Column Summary",
        "| Column | Type | Null Count | Null % | Unique Values |",
        "|--------|------|-----------|--------|---------------|",
    ]
    for col in overview.columns:
        lines.append(
            f"| {col.name} | {col.dtype} | {col.null_count} | {col.null_pct}% | {col.unique_count} |"
        )

    if overview.describe:
        lines += ["", "### Descriptive Statistics (numeric columns)"]
        numeric_cols = [c for c in overview.describe[0].keys() if c != "stat"]
        header = "| stat | " + " | ".join(numeric_cols) + " |"
        sep = "|------|" + "|".join(["------"] * len(numeric_cols)) + "|"
        lines += [header, sep]
        for row in overview.describe:
            vals = []
            for col in numeric_cols:
                v = row.get(col)
                vals.append(f"{v:.4g}" if isinstance(v, float) else str(v))
            lines.append(f"| {row['stat']} | " + " | ".join(vals) + " |")

    lines += [
        "",
        "---",
        "Based on the above, please provide:",
        "1. **Executive Summary** — 2–3 sentences describing what this dataset contains.",
        "2. **Data Quality Issues** — nulls, suspicious values, type mismatches, or anything concerning.",
        "3. **Notable Patterns** — distributions, outliers, correlations, skewness.",
        "4. **Recommended Next Steps** — cleaning, feature engineering, or analysis to perform.",
    ]
    return "\n".join(lines)


def generate_insights(overview: DatasetOverview) -> str:
    client = _get_client()
    model = os.getenv("OLLAMA_MODEL", "llama3.2")
    prompt = _build_prompt(overview)
    response = client.chat(
        model=model,
        messages=[
            {
                "role": "system",
                "content": (
                    "You are a senior data analyst. Given a structured summary of a dataset, "
                    "provide concise, actionable insights in Markdown. Use headers, bullet points, "
                    "and bold text for clarity. Do not fabricate data beyond what is provided."
                ),
            },
            {"role": "user", "content": prompt},
        ],
    )
    return response["message"]["content"]
