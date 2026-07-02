import "./ATSScore.css";
import { useEffect, useState } from "react";

function ATSScore() {

  const targetScore = 87; // Temporary value (later we'll get this from backend)

  const [score, setScore] = useState(0);

  useEffect(() => {

    let current = 0;

    const timer = setInterval(() => {

      current++;

      setScore(current);

      if (current >= targetScore) {
        clearInterval(timer);
      }

    }, 20);

    return () => clearInterval(timer);

  }, []);

  return (

    <div className="ats-card">

      <div className="score-circle">

        <h1>{score}%</h1>

      </div>

      <h2>ATS Compatibility Score</h2>

      <p>
        Your resume is performing well. Continue improving your skills and keywords.
      </p>

    </div>

  );

}

export default ATSScore;