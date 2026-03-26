from __future__ import annotations
import io
from fastapi import UploadFile, HTTPException
import pandas as pd

MAX_FILE_SIZE = 50 * 1024 * 1024  # 50 MB


def parse_upload(file: UploadFile) -> pd.DataFrame:
    filename = file.filename or ""
    content = file.file.read()

    if len(content) > MAX_FILE_SIZE:
        raise HTTPException(status_code=413, detail="File exceeds 50 MB limit.")

    if filename.endswith(".csv"):
        try:
            return pd.read_csv(io.BytesIO(content))
        except Exception as e:
            raise HTTPException(status_code=422, detail=f"Could not parse CSV: {e}")

    if filename.endswith(".xlsx") or filename.endswith(".xls"):
        try:
            return pd.read_excel(io.BytesIO(content))
        except Exception as e:
            raise HTTPException(status_code=422, detail=f"Could not parse Excel: {e}")

    raise HTTPException(
        status_code=422,
        detail="Unsupported file type. Please upload a .csv, .xlsx, or .xls file.",
    )
