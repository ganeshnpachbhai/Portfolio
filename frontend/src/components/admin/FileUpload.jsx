import React, { useState, useRef } from "react";
import { Upload, FileText, Image as ImageIcon, X } from "lucide-react";
import { getMediaUrl } from "../../utils/media";

const FileUpload = ({
  label,
  currentFile,
  accept = "image/*",
  onChange,
  type = "image",
}) => {
  const [dragOver, setDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const fileInputRef = useRef(null);

  const existingMediaUrl = currentFile && typeof currentFile === "string" ? getMediaUrl(currentFile) : null;

  const handleFileSelect = (file) => {
    if (!file) return;

    setSelectedFile(file);
    onChange(file);

    if (file.type.startsWith("image/")) {
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    } else {
      setPreviewUrl(null);
    }
  };

  const handleInputChange = (e) => {
    const file = e.target.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFileSelect(file);
  };

  const handleClear = () => {
    setSelectedFile(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
    onChange(null);
  };

  return (
    <div className="file-upload-container">
      {label && <label className="form-group-label">{label}</label>}

      <div
        className={`file-upload-dropzone ${dragOver ? "drag-over" : ""}`}
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          onChange={handleInputChange}
          className="file-upload-input"
        />

        {previewUrl ? (
          <div className="file-preview-image-wrapper">
            <img src={previewUrl} alt="Preview" className="file-preview-image" />
          </div>
        ) : selectedFile ? (
          <div className="file-preview-info">
            <FileText size={32} className="accent-icon" />
            <span className="file-name">{selectedFile.name}</span>
            <span className="file-size">
              {(selectedFile.size / 1024).toFixed(1)} KB
            </span>
          </div>
        ) : existingMediaUrl ? (
          <div className="file-preview-existing">
            {type === "image" ? (
              <img src={existingMediaUrl} alt="Current" className="file-preview-image" />
            ) : (
              <div className="file-preview-info">
                <FileText size={32} className="accent-icon" />
                <span className="file-name">Current File Attached</span>
              </div>
            )}
            <span className="change-hint">Click or drag to replace file</span>
          </div>
        ) : (
          <div className="file-upload-prompt">
            {type === "image" ? <ImageIcon size={32} /> : <Upload size={32} />}
            <p>Drag & drop file here, or browse</p>
            <span className="file-upload-types">{accept}</span>
          </div>
        )}
      </div>

      {(selectedFile || previewUrl) && (
        <button
          type="button"
          onClick={handleClear}
          className="btn btn-sm btn-outline clear-file-btn"
        >
          <X size={14} />
          <span>Remove New File</span>
        </button>
      )}
    </div>
  );
};

export default FileUpload;
