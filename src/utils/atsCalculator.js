/**
 * ATS Score Calculator v1 (Deterministic)
 * Calculates score from 0-100 based on resume content
 */

export const calculateATSScore = (resumeData) => {
  if (!resumeData) return { score: 0, suggestions: [] };

  let score = 0;
  const suggestions = [];

  // +15 if summary length is 40–120 words
  if (resumeData.summary) {
    const wordCount = resumeData.summary.trim().split(/\s+/).length;
    if (wordCount >= 40 && wordCount <= 120) {
      score += 15;
    } else if (wordCount < 40) {
      suggestions.push('Write a stronger summary (40–120 words).');
    } else {
      suggestions.push('Shorten your summary to 40–120 words.');
    }
  } else {
    suggestions.push('Add a professional summary.');
  }

  // +10 if at least 2 projects
  if (resumeData.projects && resumeData.projects.length >= 2) {
    score += 10;
  } else if (!resumeData.projects || resumeData.projects.length < 2) {
    suggestions.push('Add at least 2 projects.');
  }

  // +10 if at least 1 experience entry
  if (resumeData.experience && resumeData.experience.length >= 1) {
    score += 10;
  } else {
    suggestions.push('Add work experience.');
  }

  // +10 if skills list has ≥ 8 items (counting all categories)
  const totalSkills = (resumeData.skills?.technical?.length || 0) + 
                     (resumeData.skills?.softSkills?.length || 0) + 
                     (resumeData.skills?.tools?.length || 0);
  
  if (totalSkills >= 8) {
    score += 10;
  } else if (totalSkills < 8) {
    const remaining = Math.max(0, 8 - totalSkills);
    suggestions.push(`Add more skills (target 8+, currently need ${remaining} more).`);
  }

  // +10 if GitHub or LinkedIn link exists
  const hasGithub = resumeData.links?.github && resumeData.links.github.trim() !== '';
  const hasLinkedin = resumeData.links?.linkedin && resumeData.links.linkedin.trim() !== '';
  if (hasGithub || hasLinkedin) {
    score += 10;
  } else {
    suggestions.push('Add GitHub or LinkedIn profile link.');
  }

  // +15 if any experience/project bullet contains a number (%, X, k, etc.)
  const hasNumbers = checkForNumbers(resumeData.experience) || 
                    checkForProjectsNumbers(resumeData.projects);
  if (hasNumbers) {
    score += 15;
  } else {
    suggestions.push('Add measurable impact (numbers, %, $, k) in experience/project bullets.');
  }

  // +10 if education section has complete fields
  if (resumeData.education && resumeData.education.length > 0) {
    const hasCompleteEducation = resumeData.education.some(edu => 
      edu.degree && edu.school && edu.year
    );
    if (hasCompleteEducation) {
      score += 10;
    } else {
      suggestions.push('Complete all education fields (degree, school, year).');
    }
  } else {
    suggestions.push('Add education information.');
  }

  // Cap at 100
  score = Math.min(score, 100);

  // Limit suggestions to 3 max
  const limitedSuggestions = suggestions.slice(0, 3);

  return { score, suggestions: limitedSuggestions };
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
  if (score >= 90) return 'Excellent';
  if (score >= 75) return 'Good';
  if (score >= 60) return 'Fair';
  if (score >= 40) return 'Needs Improvement';
  return 'Poor';
};

/**
 * Get color for score meter
 */
export const getScoreColor = (score) => {
  if (score >= 90) return '#238636';
  if (score >= 75) return '#2ea043';
  if (score >= 60) return '#d29922';
  if (score >= 40) return '#db6d28';
  return '#da3633';
};
