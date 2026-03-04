import { getTemplateClass } from '../utils/templates';
import BulletGuidance from './BulletGuidance';
import './ResumePreview.css';

function ResumePreview({ data, template = 'classic', accentColor }) {
  const isEmpty = !data.personalInfo.name && 
                  !data.summary && 
                  data.education.length === 0 &&
                  data.experience.length === 0 &&
                  (!data.projects || data.projects.length === 0) &&
                  (!data.skills?.technical || data.skills.technical.length === 0);

  if (isEmpty) {
    return (
      <div className="resume-preview-empty">
        <div className="empty-state">
          <p>Start filling out your resume on the left</p>
          <p>Your preview will appear here</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`resume-preview ${getTemplateClass(template)}`}
      style={{ '--accent-color': accentColor }}
    >
      {/* Header */}
      <div className="resume-header">
        {data.personalInfo.name && (
          <h1 className="resume-name">{data.personalInfo.name}</h1>
        )}
        <div className="resume-contact">
          {data.personalInfo.email && (
            <span>{data.personalInfo.email}</span>
          )}
          {data.personalInfo.phone && (
            <span> • {data.personalInfo.phone}</span>
          )}
          {data.personalInfo.location && (
            <span> • {data.personalInfo.location}</span>
          )}
        </div>
        {(data.links.github || data.links.linkedin) && (
          <div className="resume-links">
            {data.links.github && (
              <span>github.com/{data.links.github.replace('github.com/', '')}</span>
            )}
            {data.links.linkedin && (
              <span> • linkedin.com/in/{data.links.linkedin.replace('linkedin.com/in/', '')}</span>
            )}
          </div>
        )}
      </div>

      {/* Summary */}
      {data.summary && (
        <section className="resume-section">
          <h2 className="section-title">Summary</h2>
          <p className="resume-text">{data.summary}</p>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="resume-section">
          <h2 className="section-title">Education</h2>
          {data.education.map((edu, index) => (
            <div key={index} className="resume-entry">
              <div className="entry-header">
                <span className="entry-degree">{edu.degree}</span>
                <span className="entry-year">{edu.year}</span>
              </div>
              <div className="entry-school">{edu.school}</div>
            </div>
          ))}
        </section>
      )}

      {/* Experience */}
      {data.experience.length > 0 && (
        <section className="resume-section">
          <h2 className="section-title">Experience</h2>
          {data.experience.map((exp, index) => (
            <div key={index} className="resume-entry">
              <div className="entry-header">
                <span className="entry-position">{exp.position}</span>
                <span className="entry-duration">{exp.duration}</span>
              </div>
              <div className="entry-company">{exp.company}</div>
              {exp.description && (
                <>
                  <p className="entry-description">{exp.description}</p>
                  <BulletGuidance text={exp.description} />
                </>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Projects */}
      {data.projects && data.projects.length > 0 && (
        <section className="resume-section">
          <h2 className="section-title">Projects</h2>
          {data.projects.map((proj, index) => (
            <div key={index} className="project-card">
              <div className="project-card-header">
                <h3 className="project-title">{proj.title}</h3>
                <div className="project-links">
                  {proj.liveUrl && (
                    <a 
                      href={proj.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                      title="Live Demo"
                    >
                      🔗
                    </a>
                  )}
                  {proj.githubUrl && (
                    <a 
                      href={proj.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                      title="GitHub Repository"
                    >
                      📦
                    </a>
                  )}
                </div>
              </div>
              {proj.description && (
                <p className="project-description">{proj.description}</p>
              )}
              {proj.techStack && proj.techStack.length > 0 && (
                <div className="project-tech-stack">
                  {proj.techStack.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-pill">{tech}</span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </section>
      )}

      {/* Skills */}
      {data.skills && (
        <section className="resume-section">
          <h2 className="section-title">Skills</h2>
          
          {data.skills.technical && data.skills.technical.length > 0 && (
            <div className="skill-group">
              <h3 className="skill-group-title">Technical Skills</h3>
              <div className="skill-pills">
                {data.skills.technical.map((skill, index) => (
                  <span key={index} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          )}
          
          {data.skills.softSkills && data.skills.softSkills.length > 0 && (
            <div className="skill-group">
              <h3 className="skill-group-title">Soft Skills</h3>
              <div className="skill-pills">
                {data.skills.softSkills.map((skill, index) => (
                  <span key={index} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          )}
          
          {data.skills.tools && data.skills.tools.length > 0 && (
            <div className="skill-group">
              <h3 className="skill-group-title">Tools & Technologies</h3>
              <div className="skill-pills">
                {data.skills.tools.map((skill, index) => (
                  <span key={index} className="skill-pill">{skill}</span>
                ))}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

export default ResumePreview;
