import { useState } from 'react';
import TagInput from './TagInput';
import './ProjectsAccordion.css';

function ProjectsAccordion({ projects, onChange }) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [expandedProjectIndex, setExpandedProjectIndex] = useState(null);

  const addProject = () => {
    const newProject = {
      title: '',
      description: '',
      techStack: [],
      liveUrl: '',
      githubUrl: ''
    };
    onChange([...projects, newProject]);
    setExpandedProjectIndex(projects.length); // Expand the newly added project
  };

  const updateProject = (index, field, value) => {
    const updatedProjects = projects.map((project, i) => 
      i === index ? { ...project, [field]: value } : project
    );
    onChange(updatedProjects);
  };

  const deleteProject = (indexToDelete) => {
    const updatedProjects = projects.filter((_, index) => index !== indexToDelete);
    onChange(updatedProjects);
    if (expandedProjectIndex === indexToDelete) {
      setExpandedProjectIndex(null);
    }
  };

  const toggleProjectExpand = (index) => {
    setExpandedProjectIndex(expandedProjectIndex === index ? null : index);
  };

  return (
    <div className="projects-accordion">
      <div className="accordion-header" onClick={() => setIsExpanded(!isExpanded)}>
        <h3>Projects</h3>
        <span className="accordion-icon">{isExpanded ? '▼' : '▶'}</span>
      </div>

      {isExpanded && (
        <div className="accordion-content">
          <button className="add-project-btn" onClick={addProject}>
            + Add Project
          </button>

          {projects.map((project, index) => (
            <div key={index} className="project-entry">
              <div 
                className="project-header"
                onClick={() => toggleProjectExpand(index)}
              >
                <span className="project-title-display">
                  {project.title || `Project ${index + 1}`}
                </span>
                <div className="project-actions">
                  <span className="expand-indicator">
                    {expandedProjectIndex === index ? '▼' : '▶'}
                  </span>
                  <button 
                    type="button"
                    className="delete-project-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteProject(index);
                    }}
                  >
                    🗑️
                  </button>
                </div>
              </div>

              {expandedProjectIndex === index && (
                <div className="project-details">
                  <div className="form-group">
                    <label>Project Title *</label>
                    <input
                      type="text"
                      value={project.title}
                      onChange={(e) => updateProject(index, 'title', e.target.value)}
                      placeholder="My Awesome Project"
                    />
                  </div>

                  <div className="form-group">
                    <label>Description (max 200 characters)</label>
                    <textarea
                      value={project.description}
                      onChange={(e) => {
                        const value = e.target.value.slice(0, 200);
                        updateProject(index, 'description', value);
                      }}
                      placeholder="Describe your project..."
                      rows={4}
                    />
                    <div className="char-counter">
                      {project.description.length}/200
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Tech Stack</label>
                    <TagInput
                      tags={project.techStack}
                      onChange={(newTags) => updateProject(index, 'techStack', newTags)}
                      placeholder="Add technologies used..."
                    />
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Live URL (optional)</label>
                      <input
                        type="text"
                        value={project.liveUrl}
                        onChange={(e) => updateProject(index, 'liveUrl', e.target.value)}
                        placeholder="https://myproject.com"
                      />
                    </div>

                    <div className="form-group">
                      <label>GitHub URL (optional)</label>
                      <input
                        type="text"
                        value={project.githubUrl}
                        onChange={(e) => updateProject(index, 'githubUrl', e.target.value)}
                        placeholder="https://github.com/user/project"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProjectsAccordion;
