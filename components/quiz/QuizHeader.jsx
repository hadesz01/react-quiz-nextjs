"use client";

export default function QuizHeader({ theme, setTheme, datasetId, datasetIds, setDatasetId }) {
  return (
    <header className="topbar">
      <div className="brand">
        <div className="eyebrow">LEARNING / PRACTICE</div>
        <h1>Quiz Practice</h1>
        <p className="subheading">Luyện tập trắc nghiệm và xem giải thích đáp án</p>
      </div>
      <div className="header-tools">
        <button className="theme-toggle" onClick={() => setTheme((old) => old === "light" ? "dark" : "light")}>
          {theme === "light" ? "🌙 Giao diện tối" : "☀️ Giao diện sáng"}
        </button>
        <label className="dataset">
          Bộ câu hỏi
          <select value={datasetId} onChange={(e) => setDatasetId(e.target.value)}>
            {datasetIds.map((id) => <option key={id} value={id}>Đề {id}</option>)}
          </select>
        </label>
      </div>
    </header>
  );
}
