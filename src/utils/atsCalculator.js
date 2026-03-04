/**
 * ATS Score Calculator v2 (Deterministic)
 * Calculates score from 0-100 based on resume content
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
    suggestions.push('Write a professional summary (>50 characters) (+10 points)');
  }

  // +10 if summary contains action verbs (built, led, designed, improved, etc.)
  const actionVerbs = ['built', 'led', 'designed', 'improved', 'developed', 'created', 'managed', 'implemented', 'optimized', 'delivered', 'spearheaded', 'orchestrated', 'transformed', 'enhanced', 'established'];
  if (resumeData.summary) {
    const hasActionVerb = actionVerbs.some(verb => 
      resumeData.summary.toLowerCase().includes(verb)
    );
    if (hasActionVerb) {
      score += 10;
    } else {
      suggestions.push('Use action verbs in summary (built, led, designed) (+10 points)');
    }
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
    suggestions.push('Add work experience (+15 points)');
  }

  // +10 if at least 1 education entry
  if (resumeData.education && resumeData.education.length >= 1) {
    score += 10;
  } else {
    suggestions.push('Add education information (+10 points)');
  }

  // +10 if at least 5 skills added (counting all categories)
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
    suggestions.push('Add at least 1 project (+10 points)');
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

  // Cap at 100
  score = Math.min(score, 100);

  // Limit suggestions to top 5 by point value
  const limitedSuggestions = suggestions.slice(0, 5);

  return { score, suggestions: limitedSuggestions };
};

/**
 * Get score label based on score range
 */
export const getScoreLabel = (score) => {
  if (score >= 71) return 'Strong Resume';
  if (score >= 41) return 'Getting There';
  return 'Needs Work';
};

/**
 * Get color for score meter
 */
export const getScoreColor = (score) => {
  if (score >= 71) return '#238636'; // Green
  if (score >= 41) return '#d29922'; // Amber
  return '#da3633'; // Red
};
