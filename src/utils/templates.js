// Template types
export const TEMPLATES = {
  CLASSIC: 'classic',
  MODERN: 'modern',
  MINIMAL: 'minimal'
};

/**
 * Get template class name for resume container
 */
export const getTemplateClass = (template) => {
  return `resume-template-${template}`;
};

/**
 * Save template preference to localStorage
 */
export const saveTemplatePreference = (template) => {
  try {
    localStorage.setItem('resumeTemplate', template);
    return true;
  } catch (error) {
    console.error('Failed to save template preference:', error);
    return false;
  }
};

/**
 * Load template preference from localStorage
 */
export const loadTemplatePreference = () => {
  try {
    const stored = localStorage.getItem('resumeTemplate');
    return stored || TEMPLATES.CLASSIC; // Default to Classic
  } catch (error) {
    console.error('Failed to load template preference:', error);
    return TEMPLATES.CLASSIC;
  }
};

/**
 * Save color theme preference to localStorage
 */
export const saveColorThemePreference = (color) => {
  try {
    localStorage.setItem('resumeColorTheme', color);
    return true;
  } catch (error) {
    console.error('Failed to save color theme preference:', error);
    return false;
  }
};

/**
 * Load color theme preference from localStorage
 */
export const loadColorThemePreference = () => {
  try {
    const stored = localStorage.getItem('resumeColorTheme');
    return stored || 'hsl(168, 60%, 40%)'; // Default to Teal
  } catch (error) {
    console.error('Failed to load color theme preference:', error);
    return 'hsl(168, 60%, 40%)';
  }
};
