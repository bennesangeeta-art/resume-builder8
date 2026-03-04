import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './ProofPage.css';

const STEPS = [
  { id: '01-problem', number: 1, name: 'Problem' },
  { id: '02-market', number: 2, name: 'Market' },
  { id: '03-architecture', number: 3, name: 'Architecture' },
  { id: '04-hld', number: 4, name: 'HLD' },
  { id: '05-lld', number: 5, name: 'LLD' },
  { id: '06-build', number: 6, name: 'Build' },
  { id: '07-test', number: 7, name: 'Test' },
  { id: '08-ship', number: 8, name: 'Ship' }
];

function ProofPage() {
  const navigate = useNavigate();
  const [stepStatuses, setStepStatuses] = useState([]);
  const [lovableLink, setLovableLink] = useState('');
  const [githubLink, setGithubLink] = useState('');
  const [deployLink, setDeployLink] = useState('');

  useEffect(() => {
    loadStepStatuses();
  }, []);

  const loadStepStatuses = () => {
    const statuses = STEPS.map(step => {
      const artifact = localStorage.getItem(`rb_step_${step.number}_artifact`);
      return {
        ...step,
        complete: !!artifact,
        artifactName: artifact || 'Not uploaded'
      };
    });
    setStepStatuses(statuses);
  };

  const handleCopyFinalSubmission = () => {
    const submissionText = `AI Resume Builder - Final Submission
Project Links:
- Lovable: ${lovableLink || 'Not provided'}
- GitHub: ${githubLink || 'Not provided'}
- Deploy: ${deployLink || 'Not provided'}

All 8 steps completed with artifacts uploaded.`;
    
    navigator.clipboard.writeText(submissionText);
    alert('✓ Copied final submission to clipboard!');
  };

  return (
    <div className="proof-page-simple">
      <div className="proof-container">
        <div className="proof-header">
          <h1>Proof</h1>
          <p>Project artifacts and documentation</p>
        </div>

        <div className="proof-content">
          {/* Step Status Grid */}
          <div className="step-status-grid">
            <h2>Build Track Progress</h2>
            <div className="status-cards">
              {stepStatuses.map((step) => (
                <div 
                  key={step.id} 
                  className={`status-card ${step.complete ? 'complete' : 'pending'}`}
                >
                  <div className="card-header">
                    <span className="step-number">Step {step.number}</span>
                    {step.complete && <span className="checkmark">✓</span>}
                  </div>
                  <h3>{step.name}</h3>
                  <p className="artifact-name">{step.artifactName}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Project Links */}
          <div className="project-links-section">
            <h2>Project Links</h2>
            <div className="link-inputs">
              <div className="input-group">
                <label>Lovable Project URL</label>
                <input
                  type="text"
                  value={lovableLink}
                  onChange={(e) => setLovableLink(e.target.value)}
                  placeholder="https://lovable.dev/projects/..."
                />
              </div>
              
              <div className="input-group">
                <label>GitHub Repository URL</label>
                <input
                  type="text"
                  value={githubLink}
                  onChange={(e) => setGithubLink(e.target.value)}
                  placeholder="https://github.com/username/repo"
                />
              </div>
              
              <div className="input-group">
                <label>Deployment URL</label>
                <input
                  type="text"
                  value={deployLink}
                  onChange={(e) => setDeployLink(e.target.value)}
                  placeholder="https://your-app.vercel.app"
                />
              </div>
            </div>

            <button 
              className="copy-submission-btn"
              onClick={handleCopyFinalSubmission}
            >
              📋 Copy Final Submission
            </button>
          </div>

          {/* Completion Summary */}
          <div className="completion-summary">
            <h2>Summary</h2>
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-number">
                  {stepStatuses.filter(s => s.complete).length}/{STEPS.length}
                </span>
                <span className="stat-label">Steps Completed</span>
              </div>
              <div className="stat">
                <span className="stat-number">
                  {Math.round((stepStatuses.filter(s => s.complete).length / STEPS.length) * 100)}%
                </span>
                <span className="stat-label">Progress</span>
              </div>
            </div>
            
            {stepStatuses.every(s => s.complete) && (
              <div className="success-message">
                🎉 All steps completed! Ready for final submission.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProofPage;
