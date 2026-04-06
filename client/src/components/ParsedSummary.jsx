import { Sparkles, ListChecks } from "lucide-react";

export default function ParsedSummary({ analysis }) {
  if (!analysis) return null;

  const { summary, keyPoints } = analysis;

  return (
    <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm mb-8">
      {/* Summary */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-blue-100 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-blue-500" />
          </div>
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
            AI Summary
          </h3>
        </div>
        <p className="text-gray-700 leading-relaxed">{summary}</p>
      </div>

      {/* Key Points */}
      {keyPoints && keyPoints.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-indigo-100 flex items-center justify-center">
              <ListChecks className="w-4 h-4 text-indigo-500" />
            </div>
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
              Key Points
            </h3>
          </div>
          <ul className="space-y-2">
            {keyPoints.map((point, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-500 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-gray-600 text-sm leading-relaxed">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
