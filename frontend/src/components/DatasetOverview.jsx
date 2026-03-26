export default function DatasetOverview({ overview }) {
  const { filename, row_count, col_count, columns, numeric_cols, categorical_cols } = overview;

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-1 text-lg font-semibold text-gray-900">{filename}</h2>
      <p className="mb-4 text-sm text-gray-500">
        {row_count.toLocaleString()} rows × {col_count} columns
        {" · "}
        <span className="text-blue-600">{numeric_cols.length} numeric</span>
        {" · "}
        <span className="text-purple-600">{categorical_cols.length} categorical</span>
      </p>

      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
              <th className="pb-2 pr-4">Column</th>
              <th className="pb-2 pr-4">Type</th>
              <th className="pb-2 pr-4 text-right">Nulls</th>
              <th className="pb-2 pr-4 text-right">Null %</th>
              <th className="pb-2 text-right">Unique</th>
            </tr>
          </thead>
          <tbody>
            {columns.map((col) => (
              <tr
                key={col.name}
                className={`border-b border-gray-50 ${
                  col.null_pct > 0 ? "bg-amber-50" : ""
                }`}
              >
                <td className="py-1.5 pr-4 font-medium text-gray-800">{col.name}</td>
                <td className="py-1.5 pr-4 font-mono text-xs text-gray-500">{col.dtype}</td>
                <td className="py-1.5 pr-4 text-right text-gray-600">{col.null_count}</td>
                <td className={`py-1.5 pr-4 text-right ${col.null_pct > 0 ? "font-medium text-amber-700" : "text-gray-600"}`}>
                  {col.null_pct}%
                </td>
                <td className="py-1.5 text-right text-gray-600">{col.unique_count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
