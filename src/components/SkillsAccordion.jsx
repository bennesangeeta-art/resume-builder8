import { useState } from 'react';
import TagInput from './TagInput';
import './SkillsAccordion.css';

const SUGGESTED_SKILLS = {
  technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
  softSkills: ['Team Leadership', 'Problem Solving'],
  tools: ['Git', 'Docker', 'AWS']
};

function SkillsAccordion({ skillsData, onChange }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleSuggestSkills = () => {
    setIsLoading(true);
    
    setTimeout(() => {
      const updatedSkills = { ...skillsData };
      
      // Add suggested skills to each category (avoiding duplicates)
      SUGGESTED_SKILLS.technical.forEach(skill => {
        if (!updatedSkills.technical.includes(skill)) {
          updatedSkills.technical.push(skill);
        }
      });
      
      SUGGESTED_SKILLS.softSkills.forEach(skill => {
        if (!updatedSkills.softSkills.includes(skill)) {
          updatedSkills.softSkills.push(skill);
        }
      });
      
      SUGGESTED_SKILLS.tools.forEach(skill => {
        if (!updatedSkills.tools.includes(skill)) {
          updatedSkills.tools.push(skill);
        }
      });
      
      onChange(updatedSkills);
      setIsLoading(false);
    }, 1000);
  };

  const updateCategory = (category, newTags) => {
    onChange({
      ...skillsData,
      [category]: newTags
    });
  };

  return (
    <div className="skills-accordion">
      <div className="accordion-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h3>Skills</h3>
        <span className="accordion-icon">{isExpanded ? '▼' : '▶'}</span>
      </div>

      {isExpanded && (
        <div className="accordion-content">
          <button 
            className="suggest-btn"
            onClick={handleSuggestSkills}
            disabled={isLoading}
          >
            {isLoading ? '⏳ Suggesting...' : '✨ Suggest Skills'}
          </button>

          <div className="skill-category">
            <div className="category-header">
              <label>Technical Skills</label>
              <span className="skill-count">({skillsData.technical.length})</span>
            </div>
            <TagInput
              tags={skillsData.technical}
              onChange={(newTags) => updateCategory('technical', newTags)}
              placeholder="Add a technical skill..."
            />
          </div>

          <div className="skill-category">
            <div className="category-header">
              <label>Soft Skills</label>
              <span className="skill-count">({skillsData.softSkills.length})</span>
            </div>
            <TagInput
              tags={skillsData.softSkills}
              onChange={(newTags) => updateCategory('softSkills', newTags)}
              placeholder="Add a soft skill..."
            />
          </div>

          <div className="skill-category">
            <div className="category-header">
              <label>Tools & Technologies</label>
              <span className="skill-count">({skillsData.tools.length})</span>
            </div>
            <TagInput
              tags={skillsData.tools}
              onChange={(newTags) => updateCategory('tools', newTags)}
              placeholder="Add a tool or technology..."
            />
          </div>
        </div>
      )}
    </div>
  );
}

export default SkillsAccordion;
