import { useState } from "react";
import { useApp } from "../context/AppContext";
import SlideEditor from "./SlideEditor";
import ExportButton from "./ExportButton";
import {
  Edit3,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  StickyNote,
} from "lucide-react";

function SlideRenderer({ slide, style }) {
  if (!slide || !style) return null;

  const { layout, title, subtitle, bullets } = slide;

  const containerStyle = {
    backgroundColor: style.background,
    color: style.text,
    fontFamily: style.font,
  };

  switch (layout) {
    case "title-slide":
      return (
        <div
          className="w-full aspect-[16/9] rounded-xl overflow-hidden flex flex-col items-center justify-center p-10 relative"
          style={containerStyle}
        >
          <h1
            className="text-3xl font-bold text-center mb-3"
            style={{ color: style.primary }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className="text-lg text-center opacity-70"
              style={{ color: style.text }}
            >
              {subtitle}
            </p>
          )}
          <div
            className="absolute bottom-0 left-0 right-0 h-2"
            style={{
              background: `linear-gradient(90deg, ${style.primary}, ${style.accent})`,
            }}
          />
        </div>
      );

    case "section-header":
      return (
        <div
          className="w-full aspect-[16/9] rounded-xl overflow-hidden flex flex-col items-center justify-center p-10"
          style={containerStyle}
        >
          <h1
            className="text-2xl font-bold text-center mb-4"
            style={{ color: style.primary }}
          >
            {title}
          </h1>
          <div
            className="w-20 h-1 rounded-full"
            style={{ backgroundColor: style.accent }}
          />
          {subtitle && (
            <p
              className="text-sm text-center mt-4 opacity-60"
              style={{ color: style.text }}
            >
              {subtitle}
            </p>
          )}
        </div>
      );

    case "two-column":
      const mid = Math.ceil((bullets || []).length / 2);
      const leftBullets = (bullets || []).slice(0, mid);
      const rightBullets = (bullets || []).slice(mid);

      return (
        <div
          className="w-full aspect-[16/9] rounded-xl overflow-hidden flex flex-col p-8"
          style={containerStyle}
        >
          <h2
            className="text-xl font-bold mb-1"
            style={{ color: style.primary }}
          >
            {title}
          </h2>
          <div
            className="w-12 h-0.5 rounded-full mb-5"
            style={{ backgroundColor: style.accent }}
          />
          <div className="flex-1 grid grid-cols-2 gap-6">
            <div className="space-y-2.5">
              {leftBullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: style.accent }}
                  />
                  <span className="text-sm leading-relaxed">{bullet}</span>
                </div>
              ))}
            </div>
            <div className="space-y-2.5">
              {rightBullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-2.5">
                  <div
                    className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                    style={{ backgroundColor: style.accent }}
                  />
                  <span className="text-sm leading-relaxed">{bullet}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case "key-takeaway":
      return (
        <div
          className="w-full aspect-[16/9] rounded-xl overflow-hidden flex flex-col items-center justify-center p-10"
          style={{
            ...containerStyle,
            background: `linear-gradient(135deg, ${style.primary}15, ${style.accent}15)`,
          }}
        >
          <div
            className="w-12 h-1 rounded-full mb-6"
            style={{ backgroundColor: style.accent }}
          />
          <h1
            className="text-2xl font-bold text-center mb-4"
            style={{ color: style.primary }}
          >
            {title}
          </h1>
          {bullets && bullets.length > 0 && (
            <div className="max-w-md space-y-3">
              {bullets.map((bullet, idx) => (
                <p
                  key={idx}
                  className="text-center text-sm leading-relaxed"
                  style={{ color: style.text }}
                >
                  {bullet}
                </p>
              ))}
            </div>
          )}
          <div
            className="w-12 h-1 rounded-full mt-6"
            style={{ backgroundColor: style.accent }}
          />
        </div>
      );

    case "content":
    default:
      return (
        <div
          className="w-full aspect-[16/9] rounded-xl overflow-hidden flex flex-col p-8"
          style={containerStyle}
        >
          <h2
            className="text-xl font-bold mb-1"
            style={{ color: style.primary }}
          >
            {title}
          </h2>
          <div
            className="w-12 h-0.5 rounded-full mb-5"
            style={{ backgroundColor: style.accent }}
          />
          <div className="flex-1 space-y-2.5">
            {(bullets || []).map((bullet, idx) => (
              <div key={idx} className="flex items-start gap-2.5">
                <div
                  className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                  style={{ backgroundColor: style.accent }}
                />
                <span className="text-sm leading-relaxed">{bullet}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

function SlideThumbnail({ slide, style, index, isActive, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full text-left rounded-xl overflow-hidden border-2
        transition-all duration-200
        ${
          isActive
            ? "border-blue-500 ring-2 ring-blue-500/20 shadow-md"
            : "border-gray-200 hover:border-gray-300"
        }
      `}
    >
      <div className="p-0.5">
        <div className="scale-100 pointer-events-none">
          <div
            className="aspect-[16/9] rounded-lg overflow-hidden flex flex-col p-3"
            style={{
              backgroundColor: style.background,
              color: style.text,
              fontFamily: style.font,
              fontSize: "4px",
            }}
          >
            <div
              className="font-bold mb-1"
              style={{ color: style.primary, fontSize: "6px" }}
            >
              {slide.title}
            </div>
            <div
              className="w-4 h-px rounded-full mb-1"
              style={{ backgroundColor: style.accent }}
            />
            {(slide.bullets || []).slice(0, 3).map((_, bIdx) => (
              <div key={bIdx} className="flex items-center gap-0.5 mb-0.5">
                <div
                  className="w-0.5 h-0.5 rounded-full flex-shrink-0"
                  style={{ backgroundColor: style.accent }}
                />
                <div
                  className="h-px rounded-full"
                  style={{
                    backgroundColor: style.text,
                    opacity: 0.3,
                    width: `${50 + Math.random() * 30}%`,
                  }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="px-2 py-1.5 bg-white">
        <p className="text-xs text-gray-500 font-medium truncate">
          {index + 1}. {slide.title}
        </p>
      </div>
    </button>
  );
}

export default function SlidePreview() {
  const { state, reset } = useApp();
  const { slides, selectedStyle } = state;
  const [activeIndex, setActiveIndex] = useState(0);
  const [editingIndex, setEditingIndex] = useState(null);
  const [showNotes, setShowNotes] = useState(false);

  if (!slides.length || !selectedStyle) return null;

  const activeSlide = slides[activeIndex];

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Slide Preview
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            {slides.length} slides generated -- click any slide to preview
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={reset}
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-gray-500 bg-gray-100 hover:bg-gray-200 transition-all duration-200"
          >
            <RotateCcw className="w-4 h-4" />
            Start Over
          </button>
          <ExportButton />
        </div>
      </div>

      <div className="flex gap-6">
        {/* Left Sidebar - Thumbnails */}
        <div className="w-48 flex-shrink-0 space-y-3 max-h-[600px] overflow-y-auto pr-2">
          {slides.map((slide, idx) => (
            <SlideThumbnail
              key={idx}
              slide={slide}
              style={selectedStyle}
              index={idx}
              isActive={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
            />
          ))}
        </div>

        {/* Main Preview */}
        <div className="flex-1 min-w-0">
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
            {/* Slide */}
            <div className="p-4">
              <SlideRenderer slide={activeSlide} style={selectedStyle} />
            </div>

            {/* Slide Controls */}
            <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-400">
                  Slide {activeIndex + 1} of {slides.length}
                </span>
                <span className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-500 font-mono">
                  {activeSlide.layout}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowNotes(!showNotes)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm transition-all duration-200 ${
                    showNotes
                      ? "bg-blue-50 text-blue-600"
                      : "text-gray-400 hover:text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  <StickyNote className="w-3.5 h-3.5" />
                  Notes
                  {showNotes ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
                <button
                  onClick={() => setEditingIndex(activeIndex)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-gray-400 hover:text-blue-600 hover:bg-blue-50 transition-all duration-200"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit
                </button>
              </div>
            </div>

            {/* Notes Section */}
            {showNotes && activeSlide.notes && (
              <div className="border-t border-gray-100 px-6 py-4 bg-gray-50">
                <p className="text-sm text-gray-600 leading-relaxed">
                  {activeSlide.notes}
                </p>
              </div>
            )}
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={() => setActiveIndex(Math.max(0, activeIndex - 1))}
              disabled={activeIndex === 0}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeIndex === 0
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Previous
            </button>
            <div className="flex items-center gap-1">
              {slides.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    idx === activeIndex
                      ? "bg-blue-500 w-5"
                      : "bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={() =>
                setActiveIndex(Math.min(slides.length - 1, activeIndex + 1))
              }
              disabled={activeIndex === slides.length - 1}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                activeIndex === slides.length - 1
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-gray-600 hover:bg-gray-100"
              }`}
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Slide Editor Modal */}
      {editingIndex !== null && (
        <SlideEditor
          slide={slides[editingIndex]}
          index={editingIndex}
          onClose={() => setEditingIndex(null)}
        />
      )}
    </div>
  );
}
