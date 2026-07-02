import "./LoadingScreen.css";

function LoadingScreen({
  title = "Analyzing Resume...",
  message = "Our AI is analyzing your resume. This may take a few moments. Please wait."
}) {
  return (
    <div className="loading-overlay">

      <div className="loading-card">

        {/* Spinner */}

        <div className="spinner-wrapper">

          <div className="spinner-ring"></div>

          <div className="spinner-core">
            🤖
          </div>

        </div>

        {/* Heading */}

        <h2 className="loading-title">
          {title}
        </h2>

        {/* Message */}

        <p className="loading-message">
          {message}
        </p>

        {/* Progress Dots */}

        <div className="loading-dots">

          <span></span>
          <span></span>
          <span></span>

        </div>

        {/* Tips */}

        <div className="loading-tips">

          <div className="tip">
            ✅ Reading your resume
          </div>

          <div className="tip">
            🎯 Calculating ATS Score
          </div>

          <div className="tip">
            🤖 Generating AI Feedback
          </div>

          <div className="tip">
            📊 Preparing Dashboard
          </div>

        </div>

      </div>

    </div>
  );
}

export default LoadingScreen;