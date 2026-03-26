import { useState } from "react";
import { uploadFile } from "./api/client";
import FileUpload from "./components/FileUpload";
import DatasetOverview from "./components/DatasetOverview";
import StatsTable from "./components/StatsTable";
import InsightsPanel from "./components/InsightsPanel";
import ErrorBanner from "./components/ErrorBanner";

// State machine: "idle" | "loading" | "result"

export default function App() {
  const [state, setState] = useState("idle");
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  async function handleUpload(file) {
    setState("loading");
    setResult(null);
    setError(null);
    try {
      const data = await uploadFile(file);
      setResult(data);
      setState("result");
    } catch (err) {
      setError(err.message);
      setState("idle");
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-4xl space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Analyst AI Dashboard</h1>
          <p className="mt-1 text-sm text-gray-500">
            Upload a CSV or Excel file to get statistics and AI-generated insights.
          </p>
        </div>

        {/* Error */}
        <ErrorBanner message={error} />

        {/* Upload */}
        <FileUpload onUpload={handleUpload} disabled={state === "loading"} />

        {/* Loading spinner (no results yet) */}
        {state === "loading" && (
          <div className="flex items-center justify-center gap-3 py-4 text-sm text-gray-500">
            <svg
              className="h-5 w-5 animate-spin text-blue-500"
              viewBox="0 0 24 24"
              fill="none"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8v8H4z"
              />
            </svg>
            Analysing dataset and generating insights…
          </div>
        )}

        {/* Results */}
        {(state === "result" || state === "loading") && result && (
          <>
            <DatasetOverview overview={result.overview} />
            <StatsTable describe={result.overview.describe} />
            <InsightsPanel insights={result.insights} loading={false} />
          </>
        )}

        {/* Insights skeleton while loading (no result yet) */}
        {state === "loading" && !result && (
          <InsightsPanel insights="" loading={true} />
        )}
      </div>
    </div>
  );
}
