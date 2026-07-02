import ActionButtons from "./ActionButtons";
import "./Dashboard.css";

import InfoCard from "./InfoCard";
import SectionCard from "./SectionCard";
import SummaryCard from "./SummaryCard";

function Dashboard({ data }) {
  const analysis = data?.analysis;

  if (!analysis) {
    return (
      <div className="dashboard">
        <h1 className="dashboard-title">Resume Analysis Report</h1>

        <div className="no-data">
          <h2>No Resume Analysis Found</h2>
          <p>Please upload a resume to view the analysis.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <h1 className="dashboard-title">
        Resume Analysis Report
      </h1>

      {/* Top Info Cards */}
      <div className="dashboard-top">
        <InfoCard
          title="Profession"
          value={analysis.profession}
          icon="👤"
          color="#2563eb"
        />

        <InfoCard
          title="ATS Score"
          value={`${analysis.ats_score}%`}
          icon="⭐"
          color="#16a34a"
        />
      </div>

      {/* Analysis Sections */}
      <div className="dashboard-grid">
        <SectionCard
          title="Skills"
          icon="🛠"
          items={analysis.skills}
        />

        <SectionCard
          title="Missing Skills"
          icon="⚠"
          items={analysis.missing_skills}
        />

        <SectionCard
          title="Strengths"
          icon="💪"
          items={analysis.strengths}
        />

        <SectionCard
          title="Weaknesses"
          icon="❌"
          items={analysis.weaknesses}
        />

        <SectionCard
          title="Suggestions"
          icon="💡"
          items={analysis.suggestions}
        />
      </div>

      {/* AI Summary */}
      <SummaryCard
        summary={analysis.summary}
      />
      <ActionButtons analysis={analysis} />
    </div>
  );
}

export default Dashboard;