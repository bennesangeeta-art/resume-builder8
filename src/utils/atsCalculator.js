/**
 * ATS Score Calculator v2 (Deterministic)
 * Calculates score from 0-100 based on resume content
 * Updated with new scoring rules
 */

export const calculateATSScore = (resumeData) => {
  if (!resumeData) return { score: 0, suggestions: [] };

  let score = 0;
  const suggestions = [];

  // +10 if name provided
  if (resumeData.personalInfo?.name && resumeData.personalInfo.name.trim() !== '') {
    score += 10;
  } else {
    suggestions.push('Add your full name (+10 points)');
  }

  // +10 if email provided
  if (resumeData.personalInfo?.email && resumeData.personalInfo.email.trim() !== '') {
    score += 10;
  } else {
    suggestions.push('Add your email address (+10 points)');
  }

  // +10 if summary > 50 chars
  if (resumeData.summary && resumeData.summary.length > 50) {
    score += 10;
  } else if (!resumeData.summary || resumeData.summary.length <= 50) {
    suggestions.push('Write a longer professional summary (>50 characters) (+10 points)');
  }

  // +15 if at least 1 experience entry with bullets/description
  if (resumeData.experience && resumeData.experience.length >= 1) {
    const hasDescription = resumeData.experience.some(exp => 
      exp.description && exp.description.trim() !== ''
    );
    if (hasDescription) {
      score += 15;
    } else {
      suggestions.push('Add descriptions to your experience entries (+15 points)');
    }
  } else {
    suggestions.push('Add at least one work experience (+15 points)');
  }

  // +10 if at least 1 education entry
  if (resumeData.education && resumeData.education.length >= 1) {
    score += 10;
  } else {
    suggestions.push('Add your education background (+10 points)');
  }

  // +10 if at least 5 skills added
  const totalSkills = (resumeData.skills?.technical?.length || 0) + 
                     (resumeData.skills?.softSkills?.length || 0) + 
                     (resumeData.skills?.tools?.length || 0);
  
  if (totalSkills >= 5) {
    score += 10;
  } else if (totalSkills < 5) {
    const remaining = Math.max(0, 5 - totalSkills);
    suggestions.push(`Add more skills (need ${remaining} more to reach 5) (+10 points)`);
  }

  // +10 if at least 1 project added
  if (resumeData.projects && resumeData.projects.length >= 1) {
    score += 10;
  } else {
    suggestions.push('Add at least one project (+10 points)');
  }

  // +5 if phone provided
  if (resumeData.personalInfo?.phone && resumeData.personalInfo.phone.trim() !== '') {
    score += 5;
  } else {
    suggestions.push('Add your phone number (+5 points)');
  }

  // +5 if LinkedIn provided
  if (resumeData.links?.linkedin && resumeData.links.linkedin.trim() !== '') {
    score += 5;
  } else {
    suggestions.push('Add your LinkedIn profile (+5 points)');
  }

  // +5 if GitHub provided
  if (resumeData.links?.github && resumeData.links.github.trim() !== '') {
    score += 5;
  } else {
    suggestions.push('Add your GitHub profile (+5 points)');
  }

  // +10 if summary contains action verbs
  if (resumeData.summary) {
    const hasActionVerbs = checkForActionVerbs(resumeData.summary);
    if (hasActionVerbs) {
      score += 10;
    } else {
      suggestions.push('Use action verbs in summary (built, led, designed, improved) (+10 points)');
    }
  }

  // Cap at 100
  score = Math.min(score, 100);

  // Limit suggestions to top priorities (max 5)
  const limitedSuggestions = suggestions.slice(0, 5);

  return { score, suggestions: limitedSuggestions };
};

/**
 * Check if summary contains action verbs
 */
const checkForActionVerbs = (text) => {
  if (!text) return false;
  
  const actionVerbs = [
    'built', 'lead', 'led', 'designed', 'improved', 'created',
    'developed', 'managed', 'implemented', 'optimized', 'increased',
    'reduced', 'launched', 'architected', 'engineered', 'delivered',
    'achieved', 'drove', 'spearheaded', 'executed', 'transformed'
  ];
  
  const lowerText = text.toLowerCase();
  return actionVerbs.some(verb => 
    new RegExp(`\\b${verb}\\b`, 'i').test(lowerText)
  );
};

/**
 * Check if any text field contains numbers or metrics
 */
const checkForNumbers = (items) => {
  if (!items || items.length === 0) return false;
  
  const numberPattern = /(\d+%|\d+k|\$\d+|\d+\.\d+|X\d+|\dx|\d+x)/i;
  
  return items.some(item => {
    const text = Object.values(item).join(' ');
    return numberPattern.test(text);
  });
};

/**
 * Check if project description or tech stack contains numbers
 */
const checkForProjectsNumbers = (projects) => {
  if (!projects || projects.length === 0) return false;
  
  const numberPattern = /(\d+%|\d+k|\$\d+|\d+\.\d+|X\d+|\dx|\d+x)/i;
  
  return projects.some(project => {
    const text = `${project.description || ''} ${project.techStack?.join(' ') || ''}`;
    return numberPattern.test(text);
  });
};

/**
 * Get score label based on score range
 */
export const getScoreLabel = (score) => {
  if (score <= 40) return 'Needs Work';
  if (score <= 70) return 'Getting There';
  return 'Strong Resume';
};

/**
 * Get color for score meter
 */
export const getScoreColor = (score) => {
  if (score <= 40) return '#d93025'; // Red
  if (score <= 70) return '#f9ab00'; // Amber
  return '#1e8e3e'; // Green
};
