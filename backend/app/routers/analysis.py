from __future__ import annotations
from fastapi import APIRouter, File, UploadFile
from app.schemas import AnalysisResponse
from app.services.parser import parse_upload
from app.services.stats import compute_stats
from app.services.ai_insights import generate_insights

router = APIRouter(prefix="/api/analysis", tags=["analysis"])


@router.post("/upload", response_model=AnalysisResponse)
def upload_and_analyze(file: UploadFile = File(...)) -> AnalysisResponse:
    df = parse_upload(file)
    overview = compute_stats(df, filename=file.filename or "dataset")
    insights = generate_insights(overview)
    return AnalysisResponse(overview=overview, insights=insights)
