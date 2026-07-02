import "./CTA.css";
import { useNavigate } from "react-router-dom";
import Button from "../ui/Button";

function CTA() {
  const navigate = useNavigate();

  return (
    <section className="cta">
      <div className="container">

        <div className="cta-box">

          <h2>Ready to Improve Your Resume?</h2>

          <p>
            Upload your resume today and receive AI-powered feedback,
            ATS compatibility analysis, and professional improvement
            suggestions in seconds.
          </p>

          <Button onClick={() => navigate("/upload")}>
            Upload Resume
          </Button>

        </div>

      </div>
    </section>
  );
}

export default CTA;