import { calculateATSScore, getScoreLabel, getScoreColor } from '../utils/atsCalculator';
import './ATSCircularScore.css';

function ATSCircularScore({ resumeData }) {
  const { score, suggestions } = calculateATSScore(resumeData);
  
  // Calculate circle properties
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  
  // Determine score range for styling
  const getScoreRange = () => {
    if (score <= 40) return 'needs-work';
    if (score <= 70) return 'getting-there';
    return 'strong';
  };
  
  const scoreRange = getScoreRange();
  const label = getScoreLabel(score);
  const color = getScoreColor(score);
  
  return (
    <div className="ats-circular-score">
      <div className="score-header">
        <h3>ATS Score</h3>
        <span className={`score-badge ${scoreRange}`}>
          {label}
        </span>
      </div>
      
      <div className="circular-progress-container">
        <svg className="circular-progress" width="140" height="140" viewBox="0 0 120 120">
          {/* Background circle */}
          <circle
            className="progress-bg"
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke="#e5e5e5"
            strokeWidth="8"
          />
          {/* Progress circle */}
          <circle
            className="progress-bar"
            cx="60"
            cy="60"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeDasharray={circumference}
            style={{
              strokeDashoffset,
              transition: 'stroke-dashoffset 0.5s ease-in-out'
            }}
            strokeLinecap="round"
            transform="rotate(-90 60 60)"
          />
          {/* Score text in center */}
          <text
            className="score-text"
            x="60"
            y="55"
            textAnchor="middle"
            fontSize="32"
            fontWeight="bold"
            fill={color}
          >
            {score}
          </text>
          <text
            className="score-max"
            x="60"
            y="75"
            textAnchor="middle"
            fontSize="12"
            fill="#666666"
          >
            / 100
          </text>
        </svg>
      </div>
      
      {/* Improvement Suggestions */}
      {suggestions.length > 0 && (
        <div className="improvement-suggestions">
          <h4>Boost Your Score:</h4>
          <ul className="suggestion-list">
            {suggestions.map((suggestion, index) => (
              <li key={index} className="suggestion-item">
                <span className="suggestion-bullet">•</span>
                {suggestion}
              </li>
            ))}
          </ul>
        </div>
      )}
      
      {suggestions.length === 0 && (
        <div className="success-message">
          <span className="success-icon">✓</span>
          <p>Great job! Your resume looks strong.</p>
        </div>
      )}
    </div>
  );
}

export default ATSCircularScore;
