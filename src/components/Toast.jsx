import './Toast.css';

function Toast({ message, isVisible, onClose }) {
  if (!isVisible) return null;

  return (
    <div className="toast-container">
      <div className="toast-message">
        <span className="toast-icon">✓</span>
        {message}
      </div>
    </div>
  );
}

export default Toast;
