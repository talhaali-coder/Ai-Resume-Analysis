import "../styles/pages.css";

function About() {
  return (
    <div className="page-wrapper">

      <div className="page-container fade-up">

        <h1 className="page-title">
          About <span>AI Resume Analyzer</span>
        </h1>

        <p className="page-subtitle">
          AI Resume Analyzer is an intelligent web application that helps
          job seekers improve their resumes using Artificial Intelligence.
          The system analyzes resumes, calculates ATS scores, identifies
          strengths and weaknesses, and provides personalized suggestions
          to increase interview opportunities.
        </p>

        {/* Project Overview */}

        <div className="glass-card page-section">

          <h2
            style={{
              color: "#ffffff",
              marginBottom: "20px",
              fontSize: "30px",
            }}
          >
            🚀 Project Overview
          </h2>

          <p
            style={{
              color: "#cbd5e1",
              lineHeight: "1.9",
              fontSize: "17px",
            }}
          >
            Our AI Resume Analyzer combines modern Artificial Intelligence
            with Applicant Tracking System (ATS) analysis to provide users
            with professional resume evaluations. Whether you are a software
            engineer, graphic designer, accountant, teacher, marketer, or
            any other professional, the system intelligently analyzes your
            resume according to your field.
          </p>

        </div>

        {/* Features */}

        <div
          className="page-section"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
            gap: "25px",
          }}
        >

          <div className="glass-card">

            <h3
              style={{
                color: "#ffffff",
                marginBottom: "15px",
              }}
            >
              🤖 AI Analysis
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: "1.8",
              }}
            >
              Advanced AI analyzes your resume and generates professional
              feedback based on your career profile.
            </p>

          </div>

          <div className="glass-card">

            <h3
              style={{
                color: "#ffffff",
                marginBottom: "15px",
              }}
            >
              ⭐ ATS Score
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: "1.8",
              }}
            >
              Instantly receive an ATS compatibility score that reflects how
              well your resume is optimized for modern recruitment systems.
            </p>

          </div>

          <div className="glass-card">

            <h3
              style={{
                color: "#ffffff",
                marginBottom: "15px",
              }}
            >
              🎯 Smart Suggestions
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: "1.8",
              }}
            >
              Get personalized recommendations to improve formatting,
              keywords, achievements, and resume quality.
            </p>

          </div>

          <div className="glass-card">

            <h3
              style={{
                color: "#ffffff",
                marginBottom: "15px",
              }}
            >
              💼 Job Matching
            </h3>

            <p
              style={{
                color: "#cbd5e1",
                lineHeight: "1.8",
              }}
            >
              Compare your resume against any job description to identify
              matching skills and discover areas that need improvement.
            </p>

          </div>

        </div>

        {/* Technologies */}

        <div className="glass-card page-section">

          <h2
            style={{
              color: "#ffffff",
              marginBottom: "25px",
              fontSize: "30px",
            }}
          >
            🛠 Technologies Used
          </h2>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "15px",
            }}
          >

            {[
              "React",
              "FastAPI",
              "Python",
              "Ollama",
              "Llama 3",
              "CSS3",
              "JavaScript",
              "PDF Parsing",
              "DOCX Parsing",
              "REST API"
            ].map((tech) => (

              <span
                key={tech}
                style={{
                  padding: "12px 20px",
                  background: "#2563eb",
                  color: "#ffffff",
                  borderRadius: "30px",
                  fontWeight: "600",
                  fontSize: "15px",
                }}
              >
                {tech}
              </span>

            ))}

          </div>

        </div>

        {/* Footer */}

        <div
          style={{
            marginTop: "50px",
            textAlign: "center",
            color: "#94a3b8",
            fontSize: "16px",
          }}
        >
          <p>
            © 2026 AI Resume Analyzer
          </p>

          <p
            style={{
              marginTop: "10px",
            }}
          >
            Built with ❤️ using React, FastAPI & Artificial Intelligence
          </p>
        </div>

      </div>

    </div>
  );
}

export default About;