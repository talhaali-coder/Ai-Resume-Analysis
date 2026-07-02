import { useEffect, useState } from "react";

function ScoreCircle({ score }) {

  const [progress, setProgress] = useState(0);

  useEffect(() => {

    let current = 0;

    const interval = setInterval(() => {

      current++;

      setProgress(current);

      if (current >= score)
        clearInterval(interval);

    }, 15);

    return () => clearInterval(interval);

  }, [score]);

  const radius = 85;

  const circumference = 2 * Math.PI * radius;

  const offset =
    circumference -
    (progress / 100) * circumference;

  const getColor = () => {

    if (progress >= 85)
      return "#22c55e";

    if (progress >= 70)
      return "#f59e0b";

    return "#ef4444";

  };

  const getStatus = () => {

    if (progress >= 85)
      return "Excellent Match";

    if (progress >= 70)
      return "Good Match";

    if (progress >= 50)
      return "Average Match";

    return "Needs Improvement";

  };

  return (

    <div className="score-wrapper">

      <h2>
        ATS Match Score
      </h2>

      <svg
        width="220"
        height="220"
      >

        <circle
          cx="110"
          cy="110"
          r={radius}
          stroke="#1e293b"
          strokeWidth="15"
          fill="none"
        />

        <circle
          cx="110"
          cy="110"
          r={radius}
          stroke={getColor()}
          strokeWidth="15"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 110 110)"
          style={{
            transition:
              "stroke-dashoffset .3s ease"
          }}
        />

        <text
          x="50%"
          y="48%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="white"
          fontSize="40"
          fontWeight="700"
        >

          {progress}%

        </text>

        <text
          x="50%"
          y="62%"
          dominantBaseline="middle"
          textAnchor="middle"
          fill="#94a3b8"
          fontSize="16"
        >

          ATS Score

        </text>

      </svg>

      <h3
        style={{
          color: getColor()
        }}
      >

        {getStatus()}

      </h3>

    </div>

  );

}

export default ScoreCircle;