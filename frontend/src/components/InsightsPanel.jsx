import ReactMarkdown from "react-markdown";

function Skeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-4 bg-gray-200 rounded w-3/4" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-5/6" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-4 bg-gray-200 rounded w-1/2 mt-4" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-4/5" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-4 bg-gray-200 rounded w-2/3 mt-4" />
      <div className="h-3 bg-gray-200 rounded w-full" />
      <div className="h-3 bg-gray-200 rounded w-3/4" />
    </div>
  );
}

export default function InsightsPanel({ insights, loading }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Insights</h2>
      {loading ? (
        <Skeleton />
      ) : (
        <div className="prose prose-sm max-w-none text-gray-700
          prose-headings:text-gray-900 prose-headings:font-semibold
          prose-strong:text-gray-900
          prose-li:my-0.5
          prose-p:my-2">
          <ReactMarkdown>{insights}</ReactMarkdown>
        </div>
      )}
    </div>
  );
}
