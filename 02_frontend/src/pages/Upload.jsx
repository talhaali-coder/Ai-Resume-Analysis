import UploadBox from "../components/upload/UploadBox";
import "../styles/pages.css";

function Upload() {
  return (
    <div className="page-wrapper">

      <div className="page-container fade-up">

        <h1 className="page-title">
          Upload Your <span>Resume</span>
        </h1>

        <p className="page-subtitle">
          Upload your resume in PDF or DOCX format and let our AI analyze
          your skills, calculate your ATS score, identify strengths,
          highlight missing skills, and provide professional suggestions
          to improve your chances of getting hired.
        </p>

        <div className="glass-card">

          <UploadBox />

        </div>

      </div>

    </div>
  );
}

export default Upload;