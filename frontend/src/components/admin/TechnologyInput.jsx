import React, { useState } from "react";
import { Plus, X } from "lucide-react";

const TechnologyInput = ({ value = [], onChange }) => {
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
    <div className="tag-input-container">
      <div className="tag-input-wrapper">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type tech name and press Enter (e.g. Django, React)"
          className="tag-input"
        />
        <button
          type="button"
          onClick={handleAdd}
          className="btn btn-sm btn-outline tag-add-btn"
        >
          <Plus size={16} />
          <span>Add</span>
        </button>
      </div>

      <div className="tag-pills-list">
        {value.map((tech, index) => (
          <span key={index} className="tag-pill">
            <span>{tech}</span>
            <button
              type="button"
              className="tag-pill-remove"
              onClick={() => handleRemove(index)}
              aria-label={`Remove ${tech}`}
            >
              <X size={14} />
            </button>
          </span>
        ))}
      </div>
    </div>
  );
};

export default TechnologyInput;
