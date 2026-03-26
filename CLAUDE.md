# Analyst AI Dashboard

Local full-stack tool: upload CSV/Excel → get computed statistics + AI-generated insights via a local Ollama model.

## Stack
- **Backend:** FastAPI + pandas + Ollama Python SDK (Python 3.9)
- **Frontend:** React 18 + Vite 5 + Tailwind 3 + react-markdown
- **LLM:** Ollama (local, no external API) — default model `llama3.2`

## Start

```bash
# Ensure Ollama daemon is running (installed via Homebrew)
brew services start ollama

# Backend
cd backend
.venv/bin/uvicorn app.main:app --reload      # http://localhost:8000

# Frontend (separate terminal)
cd frontend
npm run dev                                   # http://localhost:5173
```

## Stop

```bash
pkill -f "uvicorn app.main:app"
pkill -f "vite --port 5173"
# Optionally stop Ollama: brew services stop ollama
```

## Environment

Copy `backend/.env.example` to `backend/.env`:
```
OLLAMA_MODEL=llama3.2
OLLAMA_BASE_URL=http://localhost:11434
ALLOWED_ORIGINS=http://localhost:5173
```

No API keys required — Ollama runs entirely locally.

## Ollama setup

```bash
# Install (once)
brew install ollama

# Pull a model (once, ~2 GB)
ollama pull llama3.2

# List available models
ollama list
```

To use a different model, change `OLLAMA_MODEL` in `backend/.env`.

## Key constraints

- Python 3.9 syntax: use `Optional[X]`, `List[X]`, `Dict[X, Y]` — not `X | None` or built-in generics
- Vite 5 only (no v6+), Tailwind 3 (no v4)
- No database — purely stateless file upload/process
- 50 MB file size limit enforced in `services/parser.py`
- Route handler is sync (`def`, not `async def`) because the Ollama SDK call is blocking; FastAPI runs it in a threadpool automatically

## API

`POST /api/analysis/upload` — accepts `multipart/form-data` with a `file` field.
Returns `{ overview: DatasetOverview, insights: string }`.

## File structure

```
backend/app/
  main.py           FastAPI app + CORS
  schemas.py        Pydantic v2 models
  routers/
    analysis.py     POST /api/analysis/upload
  services/
    parser.py       UploadFile → DataFrame (CSV/Excel, 50 MB guard)
    stats.py        DataFrame → DatasetOverview
    ai_insights.py  DatasetOverview → markdown insights via Ollama

frontend/src/
  App.jsx           3-state machine: idle / loading / result
  api/client.js     uploadFile() with FormData
  components/
    FileUpload.jsx       Drag-and-drop + click-to-browse
    DatasetOverview.jsx  Column stats table, amber rows for nulls
    StatsTable.jsx       describe() table, horizontally scrollable
    InsightsPanel.jsx    Skeleton + ReactMarkdown
    ErrorBanner.jsx
```
