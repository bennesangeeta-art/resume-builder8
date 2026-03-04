import { useState } from 'react';
import { copyResumeToClipboard, validateResumeForExport } from '../utils/exportUtils';
import './ExportControls.css';

function ExportControls({ resumeData, onPdfDownload }) {
  const [copySuccess, setCopySuccess] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [warnings, setWarnings] = useState([]);

  const handlePrint = () => {
    // Validate before print
    const validation = validateResumeForExport(resumeData);
    if (!validation.isValid) {
      setWarnings(validation.warnings);
      setShowWarning(true);
    }
    
    // Trigger browser print after short delay to show warning
    setTimeout(() => {
      window.print();
      // Notify parent about PDF download
      if (onPdfDownload) {
        onPdfDownload();
      }
    }, 100);
  };

  const handleCopyText = async () => {
    // Validate before copy
    const validation = validateResumeForExport(resumeData);
    if (!validation.isValid) {
      setWarnings(validation.warnings);
      setShowWarning(true);
    }

    const result = await copyResumeToClipboard(resumeData);
    
    if (result.success) {
      setCopySuccess(true);
      setTimeout(() => setCopySuccess(false), 2000);
    }
  };

  return (
    <div className="export-controls">
      {showWarning && warnings.length > 0 && (
        <div className="export-warning">
          <span className="warning-icon">⚠️</span>
          <div className="warning-content">
            <strong>Your resume may look incomplete.</strong>
            <ul className="warning-list">
              {warnings.map((warning, index) => (
                <li key={index}>{warning}</li>
              ))}
            </ul>
          </div>
          <button 
            className="dismiss-btn"
            onClick={() => setShowWarning(false)}
          >
            Dismiss
          </button>
        </div>
      )}

      <div className="export-buttons">
        <button className="export-btn print" onClick={handlePrint}>
          📄 Print / Save as PDF
        </button>
        <button 
          className={`export-btn copy ${copySuccess ? 'success' : ''}`}
          onClick={handleCopyText}
        >
          {copySuccess ? '✓ Copied!' : '📋 Copy as Text'}
        </button>
      </div>
    </div>
  );
}

export default ExportControls;
