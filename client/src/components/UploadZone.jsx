import { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { useApp } from "../context/AppContext";
import {
  Upload,
  FileText,
  Image,
  File,
  Presentation,
  Type,
  ArrowRight,
} from "lucide-react";

const ACCEPT_MAP = {
  "application/pdf": [".pdf"],
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
  "application/vnd.openxmlformats-officedocument.presentationml.presentation": [".pptx"],
  "image/png": [".png"],
  "image/jpeg": [".jpg", ".jpeg"],
  "text/plain": [".txt"],
};

function getFileIcon(file) {
  if (!file) return File;
  const ext = file.name.split(".").pop().toLowerCase();
  if (["png", "jpg", "jpeg"].includes(ext)) return Image;
  if (ext === "pptx") return Presentation;
  if (["pdf", "docx", "txt"].includes(ext)) return FileText;
  return File;
}

export default function UploadZone() {
  const { uploadFile, analyzeContent } = useApp();
  const [pasteText, setPasteText] = useState("");
  const [droppedFile, setDroppedFile] = useState(null);

  const onDrop = useCallback(
    (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];
        setDroppedFile(file);
        uploadFile(file);
      }
    },
    [uploadFile]
  );

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: ACCEPT_MAP,
    multiple: false,
    maxSize: 50 * 1024 * 1024, // 50MB
  });

  const handleAnalyzeText = () => {
    if (pasteText.trim()) {
      analyzeContent(pasteText.trim());
    }
  };

  const FileIcon = droppedFile ? getFileIcon(droppedFile) : Upload;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Upload Your Content
        </h1>
        <p className="text-gray-500 text-lg">
          Drop a file or paste text to get started
        </p>
      </div>

      {/* Drag & Drop Zone */}
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 text-center cursor-pointer
          transition-all duration-200 group
          ${
            isDragActive
              ? "border-blue-400 bg-blue-50 scale-[1.02]"
              : droppedFile
              ? "border-green-300 bg-green-50"
              : "border-gray-300 bg-white hover:border-blue-300 hover:bg-blue-50/50"
          }
        `}
      >
        <input {...getInputProps()} />

        <div className="flex flex-col items-center gap-4">
          <div
            className={`
              w-16 h-16 rounded-2xl flex items-center justify-center
              transition-all duration-200
              ${
                isDragActive
                  ? "bg-blue-100 text-blue-500 scale-110"
                  : droppedFile
                  ? "bg-green-100 text-green-500"
                  : "bg-gray-100 text-gray-400 group-hover:bg-blue-100 group-hover:text-blue-500"
              }
            `}
          >
            <FileIcon className="w-8 h-8" />
          </div>

          {droppedFile ? (
            <div>
              <p className="text-lg font-medium text-green-700">
                {droppedFile.name}
              </p>
              <p className="text-sm text-green-500 mt-1">
                Processing your file...
              </p>
            </div>
          ) : isDragActive ? (
            <div>
              <p className="text-lg font-medium text-blue-600">
                Drop it right here
              </p>
            </div>
          ) : (
            <div>
              <p className="text-lg font-medium text-gray-700">
                Drag & drop your file here
              </p>
              <p className="text-sm text-gray-400 mt-2">
                or <span className="text-blue-500 font-medium">browse</span> to
                choose a file
              </p>
            </div>
          )}

          {!droppedFile && (
            <div className="flex flex-wrap items-center justify-center gap-2 mt-2">
              {[".pdf", ".docx", ".pptx", ".png", ".jpg", ".txt"].map((ext) => (
                <span
                  key={ext}
                  className="px-2.5 py-1 bg-gray-100 text-gray-500 text-xs font-medium rounded-md"
                >
                  {ext}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Divider */}
      <div className="flex items-center gap-4 my-8">
        <div className="flex-1 h-px bg-gray-200" />
        <span className="text-sm text-gray-400 font-medium">
          Or paste your content
        </span>
        <div className="flex-1 h-px bg-gray-200" />
      </div>

      {/* Text Input */}
      <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Type className="w-4 h-4 text-gray-400" />
          <label className="text-sm font-medium text-gray-700">
            Paste or type your content
          </label>
        </div>
        <textarea
          value={pasteText}
          onChange={(e) => setPasteText(e.target.value)}
          placeholder="Paste your presentation content, notes, or any text you want to restructure into slides..."
          rows={6}
          className="w-full resize-none rounded-xl border border-gray-200 p-4 text-gray-700 placeholder-gray-300 text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all duration-200"
        />
        <div className="flex justify-end mt-4">
          <button
            onClick={handleAnalyzeText}
            disabled={!pasteText.trim()}
            className={`
              flex items-center gap-2 px-6 py-2.5 rounded-lg font-medium text-sm
              transition-all duration-200
              ${
                pasteText.trim()
                  ? "bg-blue-500 text-white hover:bg-blue-600 shadow-md shadow-blue-500/25 hover:shadow-lg hover:shadow-blue-500/30"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }
            `}
          >
            Analyze Text
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
