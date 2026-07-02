import "./Suggestions.css";

const suggestions = [
  "Add Docker experience to improve ATS compatibility.",
  "Include measurable achievements (e.g., Increased sales by 20%).",
  "Use more ATS-friendly keywords from the job description.",
  "Add relevant certifications to strengthen your resume.",
  "Use strong action verbs like Developed, Led, and Implemented.",
];

function Suggestions() {
  return (
    <div className="suggestions-card">

      <h2>💡 AI Suggestions</h2>

      <div className="suggestions-list">

        {suggestions.map((item, index) => (
          <div className="suggestion-item" key={index}>

            <div className="suggestion-icon">
              ✔
            </div>

            <p>{item}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default Suggestions;