import "./Skills.css";

const skills = [
  "Python",
  "React",
  "FastAPI",
  "JavaScript",
  "HTML",
  "CSS",
  "SQL",
  "Git",
];

function Skills() {
  return (
    <div className="skills-card">

      <h2>✅ Skills Found</h2>

      <div className="skills-container">

        {skills.map((skill) => (
          <div className="skill-badge" key={skill}>
            {skill}
          </div>
        ))}

      </div>

    </div>
  );
}

export default Skills;