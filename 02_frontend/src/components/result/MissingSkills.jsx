import "./MissingSkills.css";

const missingSkills = [
  "Docker",
  "AWS",
  "Kubernetes",
  "CI/CD",
  "Node.js",
];

function MissingSkills() {
  return (
    <div className="missing-card">

      <h2>❌ Missing Skills</h2>

      <div className="missing-container">

        {missingSkills.map((skill) => (
          <div className="missing-badge" key={skill}>
            {skill}
          </div>
        ))}

      </div>

    </div>
  );
}

export default MissingSkills;