import { useApp } from "../context/AppContext";
import ParsedSummary from "./ParsedSummary";
import { LayoutGrid, Check, ArrowRight } from "lucide-react";

const STRUCTURE_COLORS = [
  { border: "border-blue-500", bg: "bg-blue-50", text: "text-blue-700", ring: "ring-blue-500" },
  { border: "border-indigo-500", bg: "bg-indigo-50", text: "text-indigo-700", ring: "ring-indigo-500" },
  { border: "border-violet-500", bg: "bg-violet-50", text: "text-violet-700", ring: "ring-violet-500" },
];

export default function StructureSelector() {
  const { state, selectStructure } = useApp();
  const { analysis, selectedStructure } = state;

  if (!analysis) return null;

  const structures = analysis.structures || [];

  return (
    <div>
      <ParsedSummary analysis={analysis} />

      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <LayoutGrid className="w-5 h-5 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-900">
            Choose a Structure
          </h2>
        </div>
        <p className="text-gray-500">
          Select how you want your slides organized
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {structures.map((structure, idx) => {
          const colors = STRUCTURE_COLORS[idx % STRUCTURE_COLORS.length];
          const isSelected =
            selectedStructure &&
            selectedStructure.name === structure.name;

          return (
            <div
              key={idx}
              className={`
                relative bg-white rounded-2xl border-2 p-6 shadow-sm
                transition-all duration-200 cursor-pointer group
                ${
                  isSelected
                    ? `${colors.border} ring-2 ${colors.ring} ring-offset-2`
                    : "border-gray-200 hover:border-gray-300 hover:shadow-md"
                }
              `}
              onClick={() => selectStructure(structure)}
            >
              {isSelected && (
                <div className="absolute top-3 right-3">
                  <div className={`w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center`}>
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                </div>
              )}

              {/* Structure Name */}
              <div className={`inline-flex items-center px-3 py-1.5 rounded-lg text-sm font-semibold mb-3 ${colors.bg} ${colors.text}`}>
                {structure.name}
              </div>

              {/* Description */}
              <p className="text-sm text-gray-500 mb-4 leading-relaxed">
                {structure.description}
              </p>

              {/* Slide Outline */}
              {structure.slides && structure.slides.length > 0 && (
                <div className="border-t border-gray-100 pt-4">
                  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
                    Slide Outline
                  </p>
                  <ol className="space-y-1.5">
                    {structure.slides.map((slide, sIdx) => (
                      <li
                        key={sIdx}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="text-gray-300 font-mono text-xs mt-0.5 w-4 flex-shrink-0">
                          {sIdx + 1}.
                        </span>
                        <span className="text-gray-600">
                          {typeof slide === "string" ? slide : slide.title || `Slide ${sIdx + 1}`}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Select Button */}
              <button
                className={`
                  w-full mt-5 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl
                  text-sm font-medium transition-all duration-200
                  ${
                    isSelected
                      ? "bg-blue-500 text-white"
                      : "bg-gray-100 text-gray-600 group-hover:bg-blue-500 group-hover:text-white"
                  }
                `}
              >
                {isSelected ? "Selected" : "Select"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
