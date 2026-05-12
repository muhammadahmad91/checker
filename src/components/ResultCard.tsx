export default function ResultCard({ result }: any) {
  if (!result?.success) {
    return <p className="text-red-400">Error loading result</p>;
  }

  const data = result.result;

  const breakdown = data?.breakdown || {
    grammar: 0,
    logic: 0,
    structure: 0,
  };

  return (
    <div className="mt-6 p-5 bg-zinc-900 border border-zinc-700 rounded-xl space-y-3">

      <h2 className="text-xl font-bold">📘 PRO AI Report</h2>

      <p>📚 Subject: {data?.subject || "Unknown"}</p>
      <p>🏆 Score: {data?.score || 0}/100</p>
      <p>📊 Grade: {data?.grade || "N/A"}</p>

      <div>
        <h3 className="font-semibold mt-2">Breakdown</h3>
        <p>Grammar: {breakdown.grammar}</p>
        <p>Logic: {breakdown.logic}</p>
        <p>Structure: {breakdown.structure}</p>
      </div>

      <div>
        <h3 className="font-semibold mt-2">❌ Mistakes</h3>
        <ul className="list-disc ml-5 text-sm text-red-300">
          {data?.mistakes?.map((m: string, i: number) => (
            <li key={i}>{m}</li>
          )) || <li>No mistakes found</li>}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold mt-2">💡 Suggestions</h3>
        <ul className="list-disc ml-5 text-sm text-blue-300">
          {data?.suggestions?.map((s: string, i: number) => (
            <li key={i}>{s}</li>
          )) || <li>No suggestions</li>}
        </ul>
      </div>

    </div>
  );
}