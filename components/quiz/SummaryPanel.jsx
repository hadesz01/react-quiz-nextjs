export default function SummaryPanel({ participantName, datasetId, questionCount, stats, progress, questionIds, setIndex, setShowSummary, restartSession }) {
  function returnToUnanswered() {
    const first = questionIds.findIndex((id) => !progress[id]?.submitted);
    setIndex(first < 0 ? 0 : first);
    setShowSummary(false);
  }

  return (
    <section className="panel summary-panel">
      <div className="eyebrow">SESSION SUMMARY</div>
      <h2>Kết quả của {participantName}</h2>
      <p className="subheading">Bộ đề {datasetId} · {questionCount} câu hỏi</p>
      <div className="summary-stats">
        <div className="stat correct-stat"><strong>{stats.correct}</strong><span>Đúng</span></div>
        <div className="stat wrong-stat"><strong>{stats.wrong}</strong><span>Sai</span></div>
        <div className="stat pending-stat"><strong>{stats.unanswered}</strong><span>Chưa trả lời / bỏ qua</span></div>
      </div>
      <p className="summary-note">Các câu bỏ qua vẫn được tính là chưa trả lời. Bạn có thể quay lại làm tiếp để cập nhật kết quả.</p>
      <div className="summary-actions">
        <button className="primary" onClick={returnToUnanswered}>Quay lại câu chưa làm</button>
        <button className="secondary-button" onClick={restartSession}>Làm lại từ đầu</button>
      </div>
    </section>
  );
}
