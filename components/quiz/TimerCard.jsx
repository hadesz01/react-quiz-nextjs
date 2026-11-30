 "use client";

export default function TimerCard({
  hours, setHours, minutes, setMinutes, remainingSeconds,
  timerRunning, startTimer, setTimerRunning, resetTimer
}) {
  function formatTime(total) {
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return [h, m, s].map((n) => String(n).padStart(2, "0")).join(":");
  }

  return (
    <section className="tool-card timer-card">
      <h3>⏱ Đồng hồ đếm ngược</h3>
      <div className="timer-inputs">
        <label>Giờ<input type="number" min="0" max="99" value={hours} disabled={timerRunning} onChange={(e) => setHours(e.target.value)} /></label>
        <label>Phút<input type="number" min="0" max="59" value={minutes} disabled={timerRunning} onChange={(e) => setMinutes(e.target.value)} /></label>
      </div>
      <div className="timer-display">{formatTime(remainingSeconds)}</div>
      <div className="timer-actions">
        {!timerRunning
          ? <button className="small-button" onClick={startTimer}>Start / Restart</button>
          : <button className="small-button" onClick={() => setTimerRunning(false)}>Pause</button>}
        <button className="small-button secondary" onClick={resetTimer}>Reset</button>
      </div>
    </section>
  );
}
