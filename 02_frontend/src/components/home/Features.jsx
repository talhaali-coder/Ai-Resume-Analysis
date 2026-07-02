import Card from "../ui/Card";
import "./Features.css";

function Features() {
  return (
    <section className="features">
      <div className="container">

        <div className="features-header">

          <h2>
            Powerful <span>Features</span>
          </h2>

          <p>
            Our AI analyzes your resume using modern ATS techniques
            and provides detailed recommendations to improve your
            chances of getting interviews.
          </p>

        </div>

        <div className="features-grid">

          <Card
            title="ATS Compatibility"
            content="Check whether your resume is optimized for Applicant Tracking Systems."
          />

          <Card
            title="Smart Suggestions"
            content="Receive AI-powered recommendations to improve your resume."
          />

          <Card
            title="Keyword Analysis"
            content="Identify missing keywords that recruiters expect to see."
          />

        </div>

      </div>
    </section>
  );
}

export default Features;