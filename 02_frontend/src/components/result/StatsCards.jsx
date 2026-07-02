import "./StatsCards.css";

const stats = [
  {
    title: "ATS Score",
    value: "87%",
    icon: "📊",
  },
  {
    title: "Skills Found",
    value: "12",
    icon: "✅",
  },
  {
    title: "Missing Skills",
    value: "5",
    icon: "❌",
  },
  {
    title: "Suggestions",
    value: "4",
    icon: "💡",
  },
];

function StatsCards() {
  return (
    <div className="stats-cards">

      {stats.map((item) => (
        <div className="stats-card" key={item.title}>

          <div className="stats-icon">
            {item.icon}
          </div>

          <h2>{item.value}</h2>

          <p>{item.title}</p>

        </div>
      ))}

    </div>
  );
}

export default StatsCards;