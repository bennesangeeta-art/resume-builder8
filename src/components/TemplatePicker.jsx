import { useState, useEffect } from 'react';
import { loadTemplatePreference, saveTemplatePreference, TEMPLATES } from '../utils/templates';
import './TemplatePicker.css';

const TEMPLATE_INFO = {
  [TEMPLATES.CLASSIC]: {
    name: 'Classic',
    description: 'Traditional single-column layout with serif headings'
  },
  [TEMPLATES.MODERN]: {
    name: 'Modern',
    description: 'Two-column with colored sidebar'
  },
  [TEMPLATES.MINIMAL]: {
    name: 'Minimal',
    description: 'Clean design with generous whitespace'
  }
};

function TemplatePicker({ currentTemplate, onTemplateChange }) {
  const [selectedTemplate, setSelectedTemplate] = useState(currentTemplate);

  useEffect(() => {
    setSelectedTemplate(currentTemplate);
  }, [currentTemplate]);

  const handleTemplateSelect = (template) => {
    setSelectedTemplate(template);
    saveTemplatePreference(template);
    if (onTemplateChange) {
      onTemplateChange(template);
    }
  };

  return (
    <div className="template-picker-container">
      <h3 className="picker-title">Choose Template</h3>
      <div className="template-thumbnails">
        {Object.values(TEMPLATES).map((templateKey) => (
          <button
            key={templateKey}
            className={`thumbnail-card ${selectedTemplate === templateKey ? 'active' : ''}`}
            onClick={() => handleTemplateSelect(templateKey)}
          >
            <div className="thumbnail-preview">
              {/* Classic Preview */}
              {templateKey === TEMPLATES.CLASSIC && (
                <div className="preview-classic">
                  <div className="preview-header-line"></div>
                  <div className="preview-section-line"></div>
                  <div className="preview-text-lines">
                    <div className="line short"></div>
                    <div className="line long"></div>
                    <div className="line medium"></div>
                  </div>
                  <div className="preview-divider"></div>
                  <div className="preview-text-lines">
                    <div className="line short"></div>
                    <div className="line medium"></div>
                  </div>
                </div>
              )}

              {/* Modern Preview */}
              {templateKey === TEMPLATES.MODERN && (
                <div className="preview-modern">
                  <div className="preview-sidebar"></div>
                  <div className="preview-main-content">
                    <div className="preview-header-small"></div>
                    <div className="preview-text-lines">
                      <div className="line short"></div>
                      <div className="line long"></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Minimal Preview */}
              {templateKey === TEMPLATES.MINIMAL && (
                <div className="preview-minimal">
                  <div className="preview-spacer-top"></div>
                  <div className="preview-text-lines">
                    <div className="line short"></div>
                    <div className="line long"></div>
                  </div>
                  <div className="preview-spacer"></div>
                  <div className="preview-text-lines">
                    <div className="line medium"></div>
                    <div className="line short"></div>
                  </div>
                </div>
              )}
            </div>
            
            <div className="thumbnail-info">
              <span className="thumbnail-name">{TEMPLATE_INFO[templateKey].name}</span>
              {selectedTemplate === templateKey && (
                <span className="checkmark">✓</span>
              )}
            </div>
            <p className="thumbnail-description">{TEMPLATE_INFO[templateKey].description}</p>
          </button>
        ))}
      </div>
    </div>
  );
}

export default TemplatePicker;
