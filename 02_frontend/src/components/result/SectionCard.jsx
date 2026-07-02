import "./SectionCard.css";

function SectionCard({ title, icon, items }) {

  const getBadgeClass = () => {

    switch (title) {

      case "Skills":
        return "badge-blue";

      case "Missing Skills":
        return "badge-orange";

      case "Strengths":
        return "badge-green";

      case "Weaknesses":
        return "badge-red";

      case "Suggestions":
        return "badge-purple";

      default:
        return "badge-blue";

    }

  };

  return (
    <div className="section-card">

      <div className="section-header">
        <h3>
          {icon} {title}
        </h3>
      </div>

      {items && items.length > 0 ? (

        <div className="badge-container">

          {items.map((item, index) => (

            <span
              key={index}
              className={`skill-badge ${getBadgeClass()}`}
            >
              {item}
            </span>

          ))}

        </div>

      ) : (

        <p className="empty-text">
          No data available.
        </p>

      )}

    </div>
  );
}

export default SectionCard;