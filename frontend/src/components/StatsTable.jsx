export default function StatsTable({ describe }) {
  if (!describe || describe.length === 0) return null;

  const numericCols = Object.keys(describe[0]).filter((k) => k !== "stat");

  function fmt(val) {
    if (val === null || val === undefined) return "—";
    if (typeof val === "number") return Number(val.toPrecision(3)).toLocaleString();
    return String(val);
  }

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-gray-900">Descriptive Statistics</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100 text-left text-xs font-semibold uppercase tracking-wide text-gray-400">
              <th className="pb-2 pr-4 sticky left-0 bg-white">Stat</th>
              {numericCols.map((col) => (
                <th key={col} className="pb-2 pr-4 text-right whitespace-nowrap">
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {describe.map((row) => (
              <tr key={row.stat} className="border-b border-gray-50">
                <td className="py-1.5 pr-4 font-medium text-gray-700 sticky left-0 bg-white">
                  {row.stat}
                </td>
                {numericCols.map((col) => (
                  <td key={col} className="py-1.5 pr-4 text-right font-mono text-xs text-gray-600">
                    {fmt(row[col])}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
