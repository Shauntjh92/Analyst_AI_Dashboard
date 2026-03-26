import { useRef, useState } from "react";

export default function FileUpload({ onUpload, disabled }) {
  const inputRef = useRef(null);
  const [dragging, setDragging] = useState(false);

  function handleFile(file) {
    if (!file) return;
    onUpload(file);
  }

  function handleDrop(e) {
    e.preventDefault();
    setDragging(false);
    if (disabled) return;
    const file = e.dataTransfer.files[0];
    handleFile(file);
  }

  function handleChange(e) {
    handleFile(e.target.files[0]);
    // reset so re-uploading same file triggers onChange
    e.target.value = "";
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); if (!disabled) setDragging(true); }}
      onDragLeave={() => setDragging(false)}
      onDrop={handleDrop}
      onClick={() => !disabled && inputRef.current?.click()}
      className={[
        "flex flex-col items-center justify-center gap-3 rounded-xl border-2 border-dashed p-12 transition-colors cursor-pointer select-none",
        disabled
          ? "border-gray-200 bg-gray-50 opacity-60 cursor-not-allowed"
          : dragging
          ? "border-blue-400 bg-blue-50"
          : "border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50",
      ].join(" ")}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".csv,.xlsx,.xls"
        className="hidden"
        onChange={handleChange}
        disabled={disabled}
      />
      <svg
        className={`h-10 w-10 ${disabled ? "text-gray-300" : "text-blue-400"}`}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5"
        />
      </svg>
      <div className="text-center">
        <p className={`text-sm font-medium ${disabled ? "text-gray-400" : "text-gray-700"}`}>
          {disabled ? "Processing…" : "Drop a file here or click to browse"}
        </p>
        <p className="mt-1 text-xs text-gray-400">.csv, .xlsx, .xls — max 50 MB</p>
      </div>
    </div>
  );
}
