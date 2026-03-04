import { useState } from 'react';
import './TagInput.css';

function TagInput({ tags, onChange, placeholder = "Add a skill..." }) {
  const [inputValue, setInputValue] = useState('');

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      if (!tags.includes(inputValue.trim())) {
        const newTags = [...tags, inputValue.trim()];
        onChange(newTags);
      }
      setInputValue('');
    }
  };

  const removeTag = (indexToRemove) => {
    const newTags = tags.filter((_, index) => index !== indexToRemove);
    onChange(newTags);
  };

  return (
    <div className="tag-input-container">
      <div className="tag-list">
        {tags.map((tag, index) => (
          <span key={index} className="tag-chip">
            {tag}
            <button 
              type="button"
              className="remove-tag-btn"
              onClick={() => removeTag(index)}
            >
              ×
            </button>
          </span>
        ))}
      </div>
      <input
        type="text"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className="tag-input-field"
      />
      <span className="tag-hint">Press Enter to add</span>
    </div>
  );
}

export default TagInput;
