import { useApp } from "../context/AppContext";
import UploadZone from "./UploadZone";
import StructureSelector from "./StructureSelector";
import StyleSelector from "./StyleSelector";
import SlidePreview from "./SlidePreview";
import {
  Upload,
  ListTree,
  Palette,
  Presentation,
  Download,
  Check,
  Loader2,
  X,
  Sparkles,
} from "lucide-react";

const STEPS = [
  { num: 1, label: "Upload", icon: Upload },
  { num: 2, label: "Structure", icon: ListTree },
  { num: 3, label: "Style", icon: Palette },
  { num: 4, label: "Preview", icon: Presentation },
  { num: 5, label: "Export", icon: Download },
];

function StepIndicator({ currentStep }) {
  return (
    <div className="flex items-center gap-1">
      {STEPS.map((step, idx) => {
        const isCompleted = currentStep > step.num;
        const isCurrent = currentStep === step.num;
        const Icon = step.icon;

        return (
          <div key={step.num} className="flex items-center">
            <div className="flex flex-col items-center">
              <div
                className={`
                  w-9 h-9 rounded-full flex items-center justify-center text-sm font-medium
                  transition-all duration-300
                  ${
                    isCompleted
                      ? "bg-green-500 text-white"
                      : isCurrent
                      ? "bg-blue-500 text-white shadow-md shadow-blue-500/30"
                      : "bg-gray-200 text-gray-400"
                  }
                `}
              >
                {isCompleted ? (
                  <Check className="w-4 h-4" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>
              <span
                className={`text-xs mt-1 font-medium transition-colors duration-200 ${
                  isCurrent
                    ? "text-blue-600"
                    : isCompleted
                    ? "text-green-600"
                    : "text-gray-400"
                }`}
              >
                {step.label}
              </span>
            </div>
            {idx < STEPS.length - 1 && (
              <div
                className={`w-8 h-0.5 mx-1 mb-5 transition-colors duration-300 ${
                  currentStep > step.num ? "bg-green-400" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

function LoadingOverlay({ message }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4 p-8 rounded-2xl bg-white shadow-xl border border-gray-100">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-4 border-blue-100 border-t-blue-500 animate-spin" />
          <Sparkles className="w-5 h-5 text-blue-500 absolute -top-1 -right-1" />
        </div>
        <p className="text-gray-700 font-medium text-lg">{message || "Processing..."}</p>
        <div className="w-48 h-2 rounded-full overflow-hidden animate-shimmer" />
      </div>
    </div>
  );
}

function ErrorBanner({ message, onDismiss }) {
  return (
    <div className="fixed top-4 right-4 z-50 max-w-md animate-slide-in">
      <div className="bg-red-50 border border-red-200 rounded-xl p-4 shadow-lg flex items-start gap-3">
        <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
          <X className="w-4 h-4 text-red-500" />
        </div>
        <div className="flex-1">
          <p className="text-sm font-medium text-red-800">Something went wrong</p>
          <p className="text-sm text-red-600 mt-1">{message}</p>
        </div>
        <button
          onClick={onDismiss}
          className="text-red-400 hover:text-red-600 transition-colors p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

export default function Layout() {
  const { state, dispatch } = useApp();
  const { step, loading, loadingMessage, error } = state;

  const dismissError = () => dispatch({ type: "SET_ERROR", payload: null });

  const renderStep = () => {
    switch (step) {
      case 1:
        return <UploadZone />;
      case 2:
        return <StructureSelector />;
      case 3:
        return <StyleSelector />;
      case 4:
      case 5:
        return <SlidePreview />;
      default:
        return <UploadZone />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-100 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <Presentation className="w-4 h-4 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Slide<span className="text-blue-500">AI</span>
            </span>
          </div>
          <StepIndicator currentStep={step} />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 py-8">{renderStep()}</main>

      {/* Loading Overlay */}
      {loading && <LoadingOverlay message={loadingMessage} />}

      {/* Error Banner */}
      {error && <ErrorBanner message={error} onDismiss={dismissError} />}
    </div>
  );
}
