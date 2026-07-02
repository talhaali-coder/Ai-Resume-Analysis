import "./SummaryCard.css";

function SummaryCard({ summary }) {
  return (
    <div className="summary-card">
      <h2>📝 Professional Summary</h2>

      <p>
        {summary || "No summary available."}
      </p>
    </div>
  );
}

export default SummaryCard;