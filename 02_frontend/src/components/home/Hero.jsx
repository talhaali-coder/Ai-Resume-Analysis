import "./Hero.css";
import Button from "../ui/Button";
import { useNavigate } from "react-router-dom";

function Hero() {
  const navigate = useNavigate();

  return (
    <section className="hero">
      <div className="container hero-content">

        {/* Left Side */}
        <div className="hero-text">

          <span className="hero-badge">
            🤖 AI Powered Resume Analyzer
          </span>

          <h1>
            Land More Interviews
            <br />
            <span>with AI Resume Analysis</span>
          </h1>

          <p>
            Upload your resume and receive an instant ATS score,
            AI-powered feedback, professional suggestions,
            and personalized improvements to help you stand out
            in today's competitive job market.
          </p>

          <div className="hero-features">
            <span>✅ ATS Score</span>
            <span>✅ AI Suggestions</span>
            <span>✅ Skill Analysis</span>
          </div>

          <div className="hero-buttons">

            <Button
              size="large"
              onClick={() => navigate("/upload")}
            >
              🚀 Analyze Resume
            </Button>

            <Button
              size="large"
              onClick={() => navigate("/about")}
            >
              📖 Learn More
            </Button>

          </div>

        </div>

        {/* Right Side */}
        <div className="hero-image">

          <div className="hero-card">

            <div className="card-header">

              <span>🤖 AI Resume Analysis</span>

              <div className="live-dot"></div>

            </div>

            <h3>Resume Score</h3>

            <div className="score">
              92%
            </div>

            <div className="score-bar">
              <div className="score-fill"></div>
            </div>

            <p className="score-status">
              Excellent ATS Match
            </p>

            <div className="analysis-list">

              <div className="analysis-item">
                ✅ ATS Compatible
              </div>

              <div className="analysis-item">
                ✅ 15 Skills Detected
              </div>

              <div className="analysis-item">
                ✅ 3 Suggestions Ready
              </div>

              <div className="analysis-item">
                ✅ AI Summary Generated
              </div>

            </div>

            <div className="card-footer">

              <small>Last Analysis</small>

              <strong>2 seconds ago</strong>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Hero;