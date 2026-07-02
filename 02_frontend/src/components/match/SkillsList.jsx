function SkillsList({ title, items, success }) {
  return (
    <div className="skills-card">

      <h2>{title}</h2>

      <div className="badge-container">

        {items.length === 0 ? (

          <div className="empty-state">
            Nothing to display
          </div>

        ) : (

          items.map((item, index) => (

            <span
              key={index}
              className={`skill-badge ${
                success ? "badge-success" : "badge-danger"
              }`}
            >
              {success ? "✔" : "✖"} {item}
            </span>

          ))

        )}

      </div>

    </div>
  );
}

export default SkillsList;