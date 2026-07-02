import "./Stats.css";

import {
  FileText,
  BadgeCheck,
  Users,
  Brain,
} from "lucide-react";

const stats = [
  {
    icon: <FileText size={40} />,
    number: "10K+",
    title: "Resumes Analyzed",
  },
  {
    icon: <BadgeCheck size={40} />,
    number: "95%",
    title: "ATS Success Rate",
  },
  {
    icon: <Users size={40} />,
    number: "5K+",
    title: "Happy Users",
  },
  {
    icon: <Brain size={40} />,
    number: "24/7",
    title: "AI Availability",
  },
];

function Stats() {
  return (
    <section className="stats">
      <div className="container">
        <div className="stats-grid">
          {stats.map((item) => (
            <div className="stat-card" key={item.title}>

              <div className="stat-icon">
                {item.icon}
              </div>

              <h2>{item.number}</h2>

              <p>{item.title}</p>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Stats;