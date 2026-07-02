import "./HowItWorks.css";

const steps = [
  {
    number: "01",
    title: "Upload Resume",
    description:
      "Upload your resume in PDF or DOCX format securely.",
  },
  {
    number: "02",
    title: "AI Analysis",
    description:
      "Our AI scans your resume and evaluates every section.",
  },
  {
    number: "03",
    title: "View Results",
    description:
      "Receive ATS score, keyword analysis, and improvement tips.",
  },
  {
    number: "04",
    title: "Improve Resume",
    description:
      "Apply recommendations and create a stronger resume.",
  },
];

function HowItWorks() {
  return (
    <section className="how-it-works">
      <div className="container">

        <div className="section-header">
          <h2>How It Works</h2>

          <p>
            Improve your resume in just four simple steps.
          </p>
        </div>

        <div className="steps-grid">
          {steps.map((step) => (
            <div className="step-card" key={step.number}>

              <div className="step-number">
                {step.number}
              </div>

              <h3>{step.title}</h3>

              <p>{step.description}</p>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default HowItWorks;