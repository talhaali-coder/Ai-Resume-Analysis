import { uploadResume } from "../../api/resumeApi";
import { useNavigate } from "react-router-dom";
import { useRef, useState } from "react";

import "./UploadBox.css";

import Button from "../ui/Button";
import LoadingScreen from "../ui/LoadingScreen";

function UploadBox() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const fileInputRef = useRef(null);
  const navigate = useNavigate();

  const handleAnalyze = async () => {
    if (!selectedFile) {
      alert("Please select a resume first.");
      return;
    }

    try {
      setLoading(true);

      const result = await uploadResume(selectedFile);

      console.log("Backend Response:", result);

      // Navigate to Result page with the expected state structure
      navigate("/result", {
        state: {
          data: result,
        },
      });

    } catch (error) {
      console.error("Upload Error:", error);

      alert("Failed to analyze resume. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const validateFile = (file) => {
    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    ];

    const maxSize = 5 * 1024 * 1024;

    if (!allowedTypes.includes(file.type)) {
      setError("❌ Only PDF, DOC and DOCX files are allowed.");
      setSelectedFile(null);
      return;
    }

    if (file.size > maxSize) {
      setError("❌ File size must be less than 5 MB.");
      setSelectedFile(null);
      return;
    }

    setError("");
    setSelectedFile(file);
  };

  const handleFileChange = (event) => {
    const file = event.target.files[0];

    if (file) {
      validateFile(file);
    }
  };

  const openFilePicker = () => {
    fileInputRef.current.click();
  };

  const handleDragOver = (event) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (event) => {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files[0];

    if (file) {
      validateFile(file);
    }
  };

  const removeFile = () => {
    setSelectedFile(null);
    setError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <>
      {loading && (
        <LoadingScreen
          title="Analyzing Your Resume..."
          message="Our AI is carefully reviewing your resume, calculating your ATS score, identifying your skills, and generating personalized recommendations. This may take a few moments. Please wait..."
        />
      )}

      <div className="upload-page">
        <div
          className={`drop-zone ${isDragging ? "dragging" : ""}`}
          onClick={openFilePicker}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
        >
          <div className="upload-icon">📄</div>

          <h3>Drag & Drop Resume Here</h3>

          <span>or Click to Browse</span>

          <div
            style={{
              margin: "25px 0",
            }}
          >
            <Button
              size="medium"
              onClick={(e) => {
                e.stopPropagation();
                openFilePicker();
              }}
            >
              Choose Resume
            </Button>
          </div>

          <small>
            Accepted: PDF • DOC • DOCX • Maximum 5 MB
          </small>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,.doc,.docx"
          hidden
          onChange={handleFileChange}
        />

        {error && (
          <p className="error-message">
            {error}
          </p>
        )}

        {selectedFile && (
          <div className="selected-file">
            <strong>Selected Resume</strong>

            <p>{selectedFile.name}</p>

            <div
              style={{
                display: "flex",
                gap: "15px",
                justifyContent: "center",
                marginTop: "20px",
                flexWrap: "wrap",
              }}
            >
              <Button
                size="small"
                onClick={removeFile}
                disabled={loading}
              >
                Remove File
              </Button>

              <Button
                size="large"
                onClick={handleAnalyze}
                disabled={loading}
              >
                {loading ? "Analyzing..." : "🚀 Analyze Resume"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default UploadBox;