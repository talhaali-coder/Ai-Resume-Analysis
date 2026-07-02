import { useState } from "react";
import { matchResume } from "../../api/matchApi";

import "./MatchDashboard.css";

function JobDescriptionBox({ setResult }) {
  const [resumeFile, setResumeFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const handleAnalyze = async () => {
    if (!resumeFile || !jobDescription.trim()) {
      alert("Please upload a resume and enter the job description.");
      return;
    }

    try {
      setLoading(true);

      const response = await matchResume(
        resumeFile,
        jobDescription
      );

      setResult(response);
    } catch (error) {
      console.error(error);
      alert("Failed to analyze job match.");
    } finally {
      setLoading(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);

    if (e.dataTransfer.files.length > 0) {
      setResumeFile(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="job-box">

      <div
        className={`upload-area ${dragging ? "dragging" : ""}`}

        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}

        onDragLeave={() => setDragging(false)}

        onDrop={handleDrop}
      >

        <label htmlFor="resume-upload">

          <div className="upload-icon">

            {dragging ? "📂" : "☁️"}

          </div>

          <h3>

            {dragging
              ? "Drop Resume Here"
              : "Upload Resume"}

          </h3>

          <p>

            {dragging
              ? "Release to upload your resume"
              : "Drag & Drop your Resume"}

          </p>

          <span>
            or click to browse
          </span>

          {resumeFile && (

    <div className="file-card">

        <div className="file-icon">
            📄
        </div>

        <div className="file-info">

            <h4>
                {resumeFile.name}
            </h4>

            <p>

                {(resumeFile.size / 1024 / 1024).toFixed(2)}

                {" MB"}

            </p>

            <span>

                🟢 Ready to Analyze

            </span>

        </div>

        <button

            className="remove-file"

            onClick={(e)=>{

                e.preventDefault();

                setResumeFile(null);

            }}

        >

            ✕

        </button>

    </div>

)}

        </label>

        <input
          id="resume-upload"
          hidden
          type="file"
          accept=".pdf,.doc,.docx"
          onChange={(e) =>
            setResumeFile(e.target.files[0])
          }
        />

      </div>

      <textarea
        placeholder="Paste the Job Description..."
        value={jobDescription}
        onChange={(e) =>
          setJobDescription(e.target.value)
        }
      />

      <button
        className="analyze-match-btn"
        disabled={loading}
        onClick={handleAnalyze}
      >
        {loading
          ? "Analyzing..."
          : "🎯 Analyze Match"}
      </button>

    </div>
  );
}

export default JobDescriptionBox;