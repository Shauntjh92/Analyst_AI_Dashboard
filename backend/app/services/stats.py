from __future__ import annotations
from typing import Any, Dict, List
import pandas as pd
from app.schemas import ColumnStats, DatasetOverview


def compute_stats(df: pd.DataFrame, filename: str) -> DatasetOverview:
    row_count, col_count = df.shape

    columns: List[ColumnStats] = []
    for col in df.columns:
        null_count = int(df[col].isna().sum())
        null_pct = round(null_count / row_count * 100, 2) if row_count > 0 else 0.0
        columns.append(
            ColumnStats(
                name=col,
                dtype=str(df[col].dtype),
                null_count=null_count,
                null_pct=null_pct,
                unique_count=int(df[col].nunique(dropna=False)),
            )
        )

    numeric_cols = df.select_dtypes(include="number").columns.tolist()
    categorical_cols = df.select_dtypes(exclude="number").columns.tolist()

    describe_rows: List[Dict[str, Any]] = []
    if numeric_cols:
        desc = df[numeric_cols].describe()
        for stat_name in desc.index:
            row: Dict[str, Any] = {"stat": stat_name}
            for col in desc.columns:
                val = desc.loc[stat_name, col]
                row[col] = None if pd.isna(val) else float(val)
            describe_rows.append(row)

    return DatasetOverview(
        filename=filename,
        row_count=row_count,
        col_count=col_count,
        columns=columns,
        describe=describe_rows,
        numeric_cols=numeric_cols,
        categorical_cols=categorical_cols,
    )
