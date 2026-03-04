import { useState, useEffect } from 'react';
import ResumePreview from '../components/ResumePreview';
import ATSCircularScore from '../components/ATSCircularScore';
import TemplatePicker from '../components/TemplatePicker';
import ColorThemePicker from '../components/ColorThemePicker';
import Toast from '../components/Toast';
import ExportControls from '../components/ExportControls';
import SkillsAccordion from '../components/SkillsAccordion';
import ProjectsAccordion from '../components/ProjectsAccordion';
import { saveResumeData, loadResumeData } from '../utils/storage';
import { loadTemplatePreference, loadColorThemePreference } from '../utils/templates';
import './BuilderPage.css';

const sampleData = {
  personalInfo: {
    name: 'John Doe',
    email: 'john.doe@email.com',
    phone: '(555) 123-4567',
    location: 'San Francisco, CA'
  },
  summary: 'Experienced software engineer with 5+ years of experience in building scalable web applications. Passionate about creating clean, efficient code and delivering exceptional user experiences.',
  education: [
    {
      degree: 'Bachelor of Science in Computer Science',
      school: 'University of California, Berkeley',
      year: '2018'
    }
  ],
  experience: [
    {
      position: 'Senior Software Engineer',
      company: 'Tech Company Inc.',
      duration: '2020 - Present',
      description: 'Led development of microservices architecture serving 1M+ users'
    },
    {
      position: 'Software Engineer',
      company: 'StartupXYZ',
      duration: '2018 - 2020',
      description: 'Built full-stack web applications using React and Node.js'
    }
  ],
  projects: [
    {
      title: 'E-commerce Platform',
      description: 'Built a complete e-commerce solution with payment integration',
      techStack: ['React', 'Node.js', 'PostgreSQL'],
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/johndoe/ecommerce'
    }
  ],
  skills: {
    technical: ['JavaScript', 'React', 'Node.js', 'Python', 'AWS'],
    softSkills: ['Team Leadership', 'Problem Solving'],
    tools: ['Git', 'Docker']
  },
  links: {
    github: 'github.com/johndoe',
    linkedin: 'linkedin.com/in/johndoe'
  }
};

function BuilderPage() {
  const [resumeData, setResumeData] = useState(() => {
    // Load from localStorage on mount
    const stored = loadResumeData();
    return stored || {
      personalInfo: {
        name: '',
        email: '',
        phone: '',
        location: ''
      },
      summary: '',
      education: [],
      experience: [],
      projects: [],
      skills: {
        technical: [],
        softSkills: [],
        tools: []
      },
      links: {
        github: '',
        linkedin: ''
      }
    };
  });

  const [selectedTemplate, setSelectedTemplate] = useState(() => {
    return loadTemplatePreference();
  });

  const [accentColor, setAccentColor] = useState(() => {
    return loadColorThemePreference();
  });

  const [showToast, setShowToast] = useState(false);

  // Auto-save to localStorage whenever resumeData changes
  useEffect(() => {
    saveResumeData(resumeData);
  }, [resumeData]);

  const handlePersonalInfoChange = (field, value) => {
    setResumeData(prev => ({
      ...prev,
      personalInfo: {
        ...prev.personalInfo,
        [field]: value
      }
    }));
  };

  const handleLoadSampleData = () => {
    setResumeData(sampleData);
  };

  const addEducation = () => {
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, { degree: '', school: '', year: '' }]
    }));
  };

  const updateEducation = (index, field, value) => {
    const updated = resumeData.education.map((edu, i) => 
      i === index ? { ...edu, [field]: value } : edu
    );
    setResumeData(prev => ({ ...prev, education: updated }));
  };

  const removeEducation = (index) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter((_, i) => i !== index)
    }));
  };

  const addExperience = () => {
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, { position: '', company: '', duration: '', description: '' }]
    }));
  };

  const updateExperience = (index, field, value) => {
    const updated = resumeData.experience.map((exp, i) => 
      i === index ? { ...exp, [field]: value } : exp
    );
    setResumeData(prev => ({ ...prev, experience: updated }));
  };

  const removeExperience = (index) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter((_, i) => i !== index)
    }));
  };



  return (
    <div className="builder-page">
      <div className="builder-container">
        {/* Left Column - Form */}
        <div className="form-column">
          <div className="form-header">
            <h2>Build Your Resume</h2>
            <button className="sample-btn" onClick={handleLoadSampleData}>
              Load Sample Data
            </button>
          </div>

          {/* Personal Info */}
          <section className="form-section">
            <h3>Personal Information</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  value={resumeData.personalInfo.name}
                  onChange={(e) => handlePersonalInfoChange('name', e.target.value)}
                  placeholder="John Doe"
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={resumeData.personalInfo.email}
                  onChange={(e) => handlePersonalInfoChange('email', e.target.value)}
                  placeholder="john@example.com"
                />
              </div>
              <div className="form-group">
                <label>Phone</label>
                <input
                  type="tel"
                  value={resumeData.personalInfo.phone}
                  onChange={(e) => handlePersonalInfoChange('phone', e.target.value)}
                  placeholder="(555) 123-4567"
                />
              </div>
              <div className="form-group">
                <label>Location</label>
                <input
                  type="text"
                  value={resumeData.personalInfo.location}
                  onChange={(e) => handlePersonalInfoChange('location', e.target.value)}
                  placeholder="San Francisco, CA"
                />
              </div>
            </div>
          </section>

          {/* Summary */}
          <section className="form-section">
            <h3>Summary</h3>
            <textarea
              value={resumeData.summary}
              onChange={(e) => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
              placeholder="Write a brief professional summary..."
              rows={4}
            />
          </section>

          {/* Education */}
          <section className="form-section">
            <div className="section-header">
              <h3>Education</h3>
              <button className="add-btn" onClick={addEducation}>+ Add</button>
            </div>
            {resumeData.education.map((edu, index) => (
              <div key={index} className="entry-card">
                <div className="form-group">
                  <label>Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateEducation(index, 'degree', e.target.value)}
                    placeholder="Bachelor of Science"
                  />
                </div>
                <div className="form-group">
                  <label>School</label>
                  <input
                    type="text"
                    value={edu.school}
                    onChange={(e) => updateEducation(index, 'school', e.target.value)}
                    placeholder="University Name"
                  />
                </div>
                <div className="form-group">
                  <label>Year</label>
                  <input
                    type="text"
                    value={edu.year}
                    onChange={(e) => updateEducation(index, 'year', e.target.value)}
                    placeholder="2018"
                  />
                </div>
                <button className="remove-btn" onClick={() => removeEducation(index)}>Remove</button>
              </div>
            ))}
          </section>

          {/* Experience */}
          <section className="form-section">
            <div className="section-header">
              <h3>Experience</h3>
              <button className="add-btn" onClick={addExperience}>+ Add</button>
            </div>
            {resumeData.experience.map((exp, index) => (
              <div key={index} className="entry-card">
                <div className="form-group">
                  <label>Position</label>
                  <input
                    type="text"
                    value={exp.position}
                    onChange={(e) => updateExperience(index, 'position', e.target.value)}
                    placeholder="Software Engineer"
                  />
                </div>
                <div className="form-group">
                  <label>Company</label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateExperience(index, 'company', e.target.value)}
                    placeholder="Company Name"
                  />
                </div>
                <div className="form-group">
                  <label>Duration</label>
                  <input
                    type="text"
                    value={exp.duration}
                    onChange={(e) => updateExperience(index, 'duration', e.target.value)}
                    placeholder="2020 - Present"
                  />
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    value={exp.description}
                    onChange={(e) => updateExperience(index, 'description', e.target.value)}
                    placeholder="Describe your responsibilities..."
                    rows={3}
                  />
                </div>
                <button className="remove-btn" onClick={() => removeExperience(index)}>Remove</button>
              </div>
            ))}
          </section>

          {/* Projects */}
          <ProjectsAccordion
            projects={resumeData.projects}
            onChange={(newProjects) => setResumeData(prev => ({ ...prev, projects: newProjects }))}
          />

          {/* Skills */}
          <SkillsAccordion
            skillsData={resumeData.skills}
            onChange={(newSkills) => setResumeData(prev => ({ ...prev, skills: newSkills }))}
          />

          {/* Links */}
          <section className="form-section">
            <h3>Links</h3>
            <div className="form-grid">
              <div className="form-group">
                <label>GitHub</label>
                <input
                  type="text"
                  value={resumeData.links.github}
                  onChange={(e) => setResumeData(prev => ({ 
                    ...prev, 
                    links: { ...prev.links, github: e.target.value } 
                  }))}
                  placeholder="github.com/username"
                />
              </div>
              <div className="form-group">
                <label>LinkedIn</label>
                <input
                  type="text"
                  value={resumeData.links.linkedin}
                  onChange={(e) => setResumeData(prev => ({ 
                    ...prev, 
                    links: { ...prev.links, linkedin: e.target.value } 
                  }))}
                  placeholder="linkedin.com/in/username"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Right Column - Live Preview + ATS Score */}
        <div className="preview-column">
          <div className="preview-header">
            <h3>ATS Score & Preview</h3>
          </div>
          
          {/* Template Picker */}
          <TemplatePicker 
            currentTemplate={selectedTemplate}
            onTemplateChange={setSelectedTemplate}
          />
          
          {/* Color Theme Picker */}
          <ColorThemePicker
            selectedColor={accentColor}
            onColorChange={(color) => {
              setAccentColor(color);
            }}
          />
          
          {/* Export Controls with PDF Toast */}
          <ExportControls 
            resumeData={resumeData}
            onPdfDownload={() => {
              setShowToast(true);
              setTimeout(() => setShowToast(false), 3000);
            }}
          />
          
          {/* ATS Circular Score with Suggestions */}
          <ATSCircularScore resumeData={resumeData} />
          
          <div className="preview-wrapper">
            <ResumePreview 
              data={resumeData} 
              template={selectedTemplate}
              accentColor={accentColor}
            />
          </div>
        </div>
        
        {/* Toast Notification */}
        <Toast 
          message="PDF export ready! Check your downloads."
          isVisible={showToast}
          onClose={() => setShowToast(false)}
        />
      </div>
    </div>
  );
}

export default BuilderPage;
