import { useApp } from "../context/AppContext";
import { Download, Loader2 } from "lucide-react";

export default function ExportButton() {
  const { state, exportDeck } = useApp();
  const { loading } = state;

  return (
    <button
      onClick={exportDeck}
      disabled={loading}
      className={`
        flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold
        transition-all duration-200
        ${
          loading
            ? "bg-gray-300 text-gray-500 cursor-not-allowed"
            : "bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/40 hover:from-blue-600 hover:to-indigo-700"
        }
      `}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        <Download className="w-4 h-4" />
      )}
      Export as .pptx
    </button>
  );
}
