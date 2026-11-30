export default function QuizQuestion({
  participantName, stats, questionIds, progress, index, setIndex,
  currentQuestion, isMulti, selected, submitted, correctAnswers,
  currentReason, isCorrect, choose, submitAnswer, skipQuestion,
  nextQuestion, setShowSummary
}) {
  return (
    <section className="panel quiz-panel">
      <div className="session-line">
        <span>Thí sinh: <strong>{participantName}</strong></span>
        <span>Đã trả lời: {stats.correct + stats.wrong}/{questionIds.length}</span>
      </div>

      <div className="question-nav" aria-label="Điều hướng câu hỏi">
        {questionIds.map((id, i) => {
          const record = progress[id];
          const status = record?.submitted ? "done" : record?.skipped ? "skipped" : record?.selected?.length ? "selected" : "pending";
          return <button key={id} className={`nav-dot ${status} ${i === index ? "current" : ""}`} onClick={() => setIndex(i)} title={`Câu ${i + 1}`}>{i + 1}</button>;
        })}
      </div>

      <div className="question-meta">
        <span className="pill">Câu {index + 1} / {questionIds.length}</span>
        <span className="type-label">{isMulti ? "Chọn nhiều đáp án" : "Chọn một đáp án"}</span>
      </div>
      <div className="progress"><span style={{ width: `${((index + 1) / questionIds.length) * 100}%` }} /></div>
      <h2 className="question">{currentQuestion.question}</h2>

      <div className="options">
        {Object.entries(currentQuestion).filter(([key]) => /^[A-Z]$/.test(key)).map(([key, value]) => {
          const checked = selected.includes(key);
          const correct = correctAnswers.includes(key);
          let className = "option";
          if (submitted && correct) className += " correct";
          else if (submitted && checked && !correct) className += " incorrect";
          else if (checked) className += " chosen";
          return (
            <label className={className} key={key}>
              <input type={isMulti ? "checkbox" : "radio"} name="answer" checked={checked} disabled={submitted} onChange={() => choose(key)} />
              <span className="option-letter">{key}</span>
              <span className="option-text">{value}</span>
              {submitted && correct && <span className="status">Đúng</span>}
              {submitted && checked && !correct && <span className="status">Bạn chọn</span>}
            </label>
          );
        })}
      </div>

      {!submitted ? (
        <div className="quiz-actions">
          <button className="primary" disabled={!selected.length} onClick={submitAnswer}>Nộp đáp án</button>
          <button className="secondary-button" onClick={skipQuestion}>Skip câu này →</button>
          {index === questionIds.length - 1 && <button className="secondary-button" onClick={() => setShowSummary(true)}>Xem tổng kết</button>}
        </div>
      ) : (
        <div className="feedback">
          <div className={`result ${isCorrect ? "success" : "fail"}`}>{isCorrect ? "Chính xác!" : "Chưa chính xác"}</div>
          <p className="answer-line"><strong>Đáp án đúng:</strong> {correctAnswers.join(", ") || "Chưa có dữ liệu"}</p>
          <h3>Giải thích</h3>
          <div className="reason-list">
            {Object.entries(currentQuestion).filter(([key]) => /^[A-Z]$/.test(key)).map(([key]) => (
              <div className="reason" key={key}>
                <strong className={correctAnswers.includes(key) ? "reason-correct" : ""}>{key}{correctAnswers.includes(key) ? " — Đáp án đúng" : ""}</strong>
                <p>{currentReason[key] || "Chưa có giải thích cho lựa chọn này."}</p>
              </div>
            ))}
          </div>
          <div className="quiz-actions">
            {index < questionIds.length - 1
              ? <button className="primary" onClick={nextQuestion}>Câu tiếp theo →</button>
              : <button className="primary" onClick={() => setShowSummary(true)}>Xem tổng kết</button>}
            <button className="secondary-button" onClick={skipQuestion}>Bỏ qua / sang câu tiếp →</button>
          </div>
        </div>
      )}
    </section>
  );
}
