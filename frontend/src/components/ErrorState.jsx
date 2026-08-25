import React from "react";
import { AlertCircle, RefreshCw } from "lucide-react";

const ErrorState = ({ message = "Unable to load data.", onRetry, title = "Something went wrong" }) => {
  return (
    <div className="error-state-card">
      <div className="error-state-icon">
        <AlertCircle size={32} />
      </div>
      <h3 className="error-state-title">{title}</h3>
      <p className="error-state-message">{message}</p>
      {onRetry && (
        <button className="error-state-button" onClick={onRetry} type="button">
          <RefreshCw size={16} />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};

export default ErrorState;
