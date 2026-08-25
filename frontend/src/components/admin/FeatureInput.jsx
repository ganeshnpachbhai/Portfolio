import React, { useState } from "react";
import { Plus, X, CheckCircle2 } from "lucide-react";

const FeatureInput = ({ value = [], onChange }) => {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    const trimmed = inputValue.trim();
    if (!trimmed) return;
    if (!value.includes(trimmed)) {
      onChange([...value, trimmed]);
    }
    setInputValue("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  const handleRemove = (index) => {
    const updated = value.filter((_, i) => i !== index);
    onChange(updated);
  };

  return (
    <div className="feature-input-container">
      <div className="tag-input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type feature description and press Enter"
          className="tag-input"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="btn btn-sm btn-outline tag-add-btn"
        >
          <Plus size={16} />
          <span>Add Feature</span>
        </button>
      </div>

      <ul className="feature-bullets-list">
        {value.map((feat, index) => (
          <li key={index} className="feature-bullet-item">
            <CheckCircle2 size={16} className="feature-bullet-icon" />
            <span className="feature-bullet-text">{feat}</span>
            <button
              type="button"
              className="tag-pill-remove"
              onClick={() => handleRemove(index)}
              aria-label="Remove feature"
            >
              <X size={14} />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FeatureInput;
