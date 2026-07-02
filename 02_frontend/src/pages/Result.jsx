import { useLocation, Navigate } from "react-router-dom";

import Dashboard from "../components/result/Dashboard";
import ActionButtons from "../components/result/ActionButtons";

import "../styles/pages.css";

function Result() {
  const location = useLocation();
  function Result() {
  const location = useLocation();

  console.log("Location State:", location.state);

  const data = location.state?.data;

  // ...
}

  const data = location.state?.data;

  // Prevent opening Result page directly without data
  if (!data) {
    return <Navigate to="/upload" replace />;
  }

  return (
    <div className="page-wrapper">

      <div className="page-container fade-up">

        <h1 className="page-title">
          Resume <span>Analysis Report</span>
        </h1>

        <p className="page-subtitle">
          Your resume has been successfully analyzed using our AI-powered
          Resume Analyzer. Review your ATS score, professional skills,
          strengths, weaknesses, and personalized recommendations below.
        </p>

        <div className="glass-card">

          <Dashboard data={data} />

        </div>

        <div
          style={{
            marginTop: "35px",
          }}
        >
          <ActionButtons data={data} />
        </div>

      </div>

    </div>
  );
}

export default Result;