import "./ActionButtons.css";
import { useNavigate } from "react-router-dom";
import { generatePDF } from "../../utils/pdfGenerator";

function ActionButtons({ analysis }) {
  const navigate = useNavigate();

  const handleAnalyzeAgain = () => {
    navigate("/upload");
  };

  const handleDownload = () => {
  generatePDF(data);
};

  return (
    <div className="action-buttons">
      <button
        className="download-btn"
        onClick={handleDownload}
      >
        📄 Download Report
      </button>

      <button
        className="analyze-btn"
        onClick={handleAnalyzeAgain}
      >
        🔄 Analyze Another Resume
      </button>
    </div>
  );
}

export default ActionButtons;