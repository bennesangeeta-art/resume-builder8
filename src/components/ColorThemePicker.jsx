import { useState, useEffect } from 'react';
import './ColorThemePicker.css';

const COLOR_THEMES = [
  { name: 'Teal', value: 'hsl(168, 60%, 40%)' },
  { name: 'Navy', value: 'hsl(220, 60%, 35%)' },
  { name: 'Burgundy', value: 'hsl(345, 60%, 35%)' },
  { name: 'Forest', value: 'hsl(150, 50%, 30%)' },
  { name: 'Charcoal', value: 'hsl(0, 0%, 25%)' }
];

const DEFAULT_COLOR = COLOR_THEMES[0].value;

function ColorThemePicker({ selectedColor, onColorChange }) {
  const [activeColor, setActiveColor] = useState(selectedColor || DEFAULT_COLOR);

  useEffect(() => {
    if (selectedColor) {
      setActiveColor(selectedColor);
    }
  }, [selectedColor]);

  const handleColorSelect = (colorValue) => {
    setActiveColor(colorValue);
    if (onColorChange) {
      onColorChange(colorValue);
    }
  };

  return (
    <div className="color-theme-picker">
      <h3 className="color-picker-title">Accent Color</h3>
      <div className="color-circles">
        {COLOR_THEMES.map((color) => (
          <button
            key={color.name}
            className={`color-circle ${activeColor === color.value ? 'active' : ''}`}
            style={{ backgroundColor: color.value }}
            onClick={() => handleColorSelect(color.value)}
            title={color.name}
          >
            {activeColor === color.value && (
              <span className="color-checkmark">✓</span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ColorThemePicker;
export { COLOR_THEMES, DEFAULT_COLOR };
