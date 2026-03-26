from __future__ import annotations
from typing import Any, Dict, List
from pydantic import BaseModel


class ColumnStats(BaseModel):
    name: str
    dtype: str
    null_count: int
    null_pct: float
    unique_count: int


class DatasetOverview(BaseModel):
    filename: str
    row_count: int
    col_count: int
    columns: List[ColumnStats]
    describe: List[Dict[str, Any]]  # [{stat: "mean", col1: ..., col2: ...}, ...]
    numeric_cols: List[str]
    categorical_cols: List[str]


class AnalysisResponse(BaseModel):
    overview: DatasetOverview
    insights: str  # Markdown from Claude
