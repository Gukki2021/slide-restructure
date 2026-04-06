import { useApp } from "../context/AppContext";
import { Palette, Check } from "lucide-react";

const STYLES = [
  {
    id: "mckinsey",
    name: "McKinsey Blue",
    primary: "#003A70",
    secondary: "#0078D4",
    accent: "#00BCF2",
    background: "#FFFFFF",
    text: "#1A1A1A",
    font: "Calibri",
  },
  {
    id: "bain",
    name: "Bain Red",
    primary: "#CC0000",
    secondary: "#8B0000",
    accent: "#FF6347",
    background: "#FFFFFF",
    text: "#333333",
    font: "Georgia",
  },
  {
    id: "minimal",
    name: "Minimal Dark",
    primary: "#1E1E2E",
    secondary: "#2D2D44",
    accent: "#7C3AED",
    background: "#121220",
    text: "#E2E8F0",
    font: "Helvetica",
  },
  {
    id: "modern",
    name: "Modern Gradient",
    primary: "#667EEA",
    secondary: "#764BA2",
    accent: "#F093FB",
    background: "#FFFFFF",
    text: "#2D3748",
    font: "Arial",
  },
];

function StyleCard({ style, isSelected, onSelect }) {
  const isDark = style.id === "minimal";

  return (
    <div
      onClick={() => onSelect(style)}
      className={`
        relative rounded-2xl border-2 overflow-hidden cursor-pointer
        transition-all duration-200 group
        ${
          isSelected
            ? "border-blue-500 ring-2 ring-blue-500 ring-offset-2 shadow-lg"
            : "border-gray-200 hover:border-gray-300 hover:shadow-md"
        }
      `}
    >
      {isSelected && (
        <div className="absolute top-3 right-3 z-10">
          <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center shadow-md">
            <Check className="w-3.5 h-3.5 text-white" />
          </div>
        </div>
      )}

      {/* Mini Slide Preview */}
      <div
        className="p-5 aspect-[16/10]"
        style={{ backgroundColor: style.background }}
      >
        {/* Title Bar */}
        <div
          className="h-2 rounded-full mb-3 w-3/4"
          style={{ backgroundColor: style.primary }}
        />
        {/* Subtitle Bar */}
        <div
          className="h-1.5 rounded-full mb-4 w-1/2 opacity-60"
          style={{ backgroundColor: style.secondary }}
        />
        {/* Bullet Lines */}
        <div className="space-y-2">
          {[0.8, 0.65, 0.7, 0.55].map((width, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                style={{ backgroundColor: style.accent }}
              />
              <div
                className="h-1 rounded-full"
                style={{
                  backgroundColor: style.text,
                  opacity: 0.3,
                  width: `${width * 100}%`,
                }}
              />
            </div>
          ))}
        </div>
        {/* Accent Bar at Bottom */}
        <div
          className="mt-4 h-1 rounded-full w-full"
          style={{
            background: `linear-gradient(90deg, ${style.primary}, ${style.accent})`,
          }}
        />
      </div>

      {/* Card Footer */}
      <div className="bg-white px-5 py-4 border-t border-gray-100">
        <p
          className="font-semibold text-sm mb-2"
          style={{ color: style.primary }}
        >
          {style.name}
        </p>
        {/* Color Swatches */}
        <div className="flex items-center gap-1.5">
          {[style.primary, style.secondary, style.accent].map((color, idx) => (
            <div
              key={idx}
              className="w-5 h-5 rounded-full border border-gray-200 shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
          <span className="text-xs text-gray-400 ml-2">{style.font}</span>
        </div>
      </div>
    </div>
  );
}

export default function StyleSelector() {
  const { state, selectStyle } = useApp();
  const { selectedStyle } = state;

  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Palette className="w-5 h-5 text-gray-400" />
          <h2 className="text-2xl font-bold text-gray-900">
            Choose a Visual Style
          </h2>
        </div>
        <p className="text-gray-500">
          Select a theme for your presentation
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {STYLES.map((style) => (
          <StyleCard
            key={style.id}
            style={style}
            isSelected={selectedStyle && selectedStyle.id === style.id}
            onSelect={selectStyle}
          />
        ))}
      </div>
    </div>
  );
}
