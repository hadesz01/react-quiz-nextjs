 "use client";

export default function ParticipantCard({
  participantName, setParticipantName, participantCollapsed,
  setParticipantCollapsed, activeSession, beginSession
}) {
  return (
    <section className="tool-card participant-card">
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "10px", marginBottom: participantCollapsed ? 0 : "10px" }}>
        <h3 style={{ margin: 0 }}>
          👤 Người làm bài
          {participantCollapsed && participantName.trim() && (
            <span style={{ fontWeight: 500, marginLeft: "6px" }}>— {participantName}</span>
          )}
        </h3>
        <button
          type="button"
          className="small-button secondary"
          onClick={() => setParticipantCollapsed((old) => !old)}
          aria-expanded={!participantCollapsed}
          title={participantCollapsed ? "Mở rộng" : "Thu gọn"}
          style={{ padding: "5px 10px", fontSize: "11px", whiteSpace: "nowrap" }}
        >
          {participantCollapsed ? "▼ Mở" : "▲ Thu gọn"}
        </button>
      </div>
      {!participantCollapsed && (
        <>
          <input
            className="name-input"
            value={participantName}
            onChange={(e) => setParticipantName(e.target.value)}
            placeholder="Nhập tên của bạn"
          />
          <button className="small-button full" onClick={beginSession}>
            {activeSession ? "Đang làm bài" : "Bắt đầu / Tiếp tục"}
          </button>
          {activeSession && <p className="saved-hint">Tiến độ được lưu tự động trên trình duyệt này.</p>}
        </>
      )}
    </section>
  );
}
