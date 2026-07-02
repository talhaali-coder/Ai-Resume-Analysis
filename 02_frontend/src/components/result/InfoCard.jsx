import "./InfoCard.css";

function InfoCard({ title, value, icon, color }) {
  const isScore = title === "ATS Score";

  return (
    <div className="info-card">
      <div className="info-icon" style={{ backgroundColor: color }}>
        {icon}
      </div>

      <div className="info-content">
        <h4>{title}</h4>

        <h2>{value}</h2>

        {isScore && (
          <>
            <div className="progress-bar">

              <div
                className="progress-fill"
                style={{
                  width: value,
                }}
              ></div>

            </div>

            <span className="score-label">
              {parseInt(value) >= 80
                ? "Excellent"
                : parseInt(value) >= 60
                ? "Good"
                : "Needs Improvement"}
            </span>
          </>
        )}
      </div>
    </div>
  );
}

export default InfoCard;