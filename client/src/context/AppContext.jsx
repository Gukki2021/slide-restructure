import { createContext, useContext, useReducer, useCallback } from "react";

const AppContext = createContext(null);

const initialState = {
  step: 1,
  file: null,
  parsedText: "",
  analysis: null,
  selectedStructure: null,
  selectedStyle: null,
  slides: [],
  loading: false,
  loadingMessage: "",
  error: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_STEP":
      return { ...state, step: action.payload };
    case "SET_FILE":
      return { ...state, file: action.payload };
    case "SET_PARSED_TEXT":
      return { ...state, parsedText: action.payload };
    case "SET_ANALYSIS":
      return { ...state, analysis: action.payload };
    case "SET_STRUCTURE":
      return { ...state, selectedStructure: action.payload };
    case "SET_STYLE":
      return { ...state, selectedStyle: action.payload };
    case "SET_SLIDES":
      return { ...state, slides: action.payload };
    case "UPDATE_SLIDE":
      return {
        ...state,
        slides: state.slides.map((slide, i) =>
          i === action.payload.index ? action.payload.slide : slide
        ),
      };
    case "SET_LOADING":
      return {
        ...state,
        loading: action.payload.loading,
        loadingMessage: action.payload.message || "",
      };
    case "SET_ERROR":
      return { ...state, error: action.payload };
    case "RESET":
      return { ...initialState };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  const uploadFile = useCallback(
    async (file) => {
      try {
        dispatch({
          type: "SET_LOADING",
          payload: { loading: true, message: "Uploading and parsing file..." },
        });
        dispatch({ type: "SET_ERROR", payload: null });

        const formData = new FormData();
        formData.append("file", file);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || "Upload failed");
        }

        const data = await res.json();
        dispatch({
          type: "SET_FILE",
          payload: {
            id: data.id,
            fileName: data.fileName,
            fileType: data.fileType,
          },
        });
        dispatch({ type: "SET_PARSED_TEXT", payload: data.text });

        // Auto-analyze after upload
        await analyzeContentInternal(data.text, dispatch);
      } catch (err) {
        dispatch({ type: "SET_ERROR", payload: err.message });
        dispatch({ type: "SET_LOADING", payload: { loading: false } });
      }
    },
    []
  );

  const analyzeContent = useCallback(
    async (text) => {
      try {
        dispatch({ type: "SET_ERROR", payload: null });
        dispatch({ type: "SET_PARSED_TEXT", payload: text });
        await analyzeContentInternal(text, dispatch);
      } catch (err) {
        dispatch({ type: "SET_ERROR", payload: err.message });
        dispatch({ type: "SET_LOADING", payload: { loading: false } });
      }
    },
    []
  );

  const selectStructure = useCallback(
    (structure) => {
      dispatch({ type: "SET_STRUCTURE", payload: structure });
      dispatch({ type: "SET_STEP", payload: 3 });
    },
    []
  );

  const selectStyle = useCallback(
    async (style) => {
      dispatch({ type: "SET_STYLE", payload: style });
      await generateSlidesInternal(state, style, dispatch);
    },
    [state.analysis, state.selectedStructure]
  );

  const generateSlides = useCallback(
    async () => {
      await generateSlidesInternal(state, state.selectedStyle, dispatch);
    },
    [state.analysis, state.selectedStructure, state.selectedStyle]
  );

  const updateSlide = useCallback(
    (index, updatedSlide) => {
      dispatch({
        type: "UPDATE_SLIDE",
        payload: { index, slide: updatedSlide },
      });
    },
    []
  );

  const exportDeck = useCallback(
    async () => {
      try {
        dispatch({
          type: "SET_LOADING",
          payload: { loading: true, message: "Generating your PPTX file..." },
        });
        dispatch({ type: "SET_ERROR", payload: null });

        const res = await fetch("/api/export", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slides: state.slides,
            style: state.selectedStyle,
          }),
        });

        if (!res.ok) {
          const errData = await res.json().catch(() => ({}));
          throw new Error(errData.error || "Export failed");
        }

        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "presentation.pptx";
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);

        dispatch({ type: "SET_STEP", payload: 5 });
        dispatch({ type: "SET_LOADING", payload: { loading: false } });
      } catch (err) {
        dispatch({ type: "SET_ERROR", payload: err.message });
        dispatch({ type: "SET_LOADING", payload: { loading: false } });
      }
    },
    [state.slides, state.selectedStyle]
  );

  const reset = useCallback(() => {
    dispatch({ type: "RESET" });
  }, []);

  const goToStep = useCallback((step) => {
    dispatch({ type: "SET_STEP", payload: step });
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        dispatch,
        uploadFile,
        analyzeContent,
        selectStructure,
        selectStyle,
        generateSlides,
        updateSlide,
        exportDeck,
        reset,
        goToStep,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Internal helpers (not exposed directly)
async function analyzeContentInternal(text, dispatch) {
  dispatch({
    type: "SET_LOADING",
    payload: { loading: true, message: "Analyzing content with AI..." },
  });

  const res = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });

  if (!res.ok) {
    const errData = await res.json().catch(() => ({}));
    throw new Error(errData.error || "Analysis failed");
  }

  const data = await res.json();
  dispatch({ type: "SET_ANALYSIS", payload: data });
  dispatch({ type: "SET_STEP", payload: 2 });
  dispatch({ type: "SET_LOADING", payload: { loading: false } });
}

async function generateSlidesInternal(state, style, dispatch) {
  try {
    dispatch({
      type: "SET_LOADING",
      payload: { loading: true, message: "Generating slides..." },
    });

    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        summary: state.analysis.summary,
        keyPoints: state.analysis.keyPoints,
        structure: state.selectedStructure,
        styleId: style.id,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.error || "Slide generation failed");
    }

    const data = await res.json();
    dispatch({ type: "SET_SLIDES", payload: data.slides });
    dispatch({ type: "SET_STEP", payload: 4 });
    dispatch({ type: "SET_LOADING", payload: { loading: false } });
  } catch (err) {
    dispatch({ type: "SET_ERROR", payload: err.message });
    dispatch({ type: "SET_LOADING", payload: { loading: false } });
  }
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}

export default AppContext;
