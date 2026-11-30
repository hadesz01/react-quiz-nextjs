"use client";

import { useEffect, useMemo, useState } from "react";
import QuizHeader from "./quiz/QuizHeader";
import ParticipantCard from "./quiz/ParticipantCard";
import TimerCard from "./quiz/TimerCard";
import WelcomePanel from "./quiz/WelcomePanel";
import SummaryPanel from "./quiz/SummaryPanel";
import QuizQuestion from "./quiz/QuizQuestion";

const RES_PATH = "/res/";
const THEME_KEY = "react-quiz-theme";

function checkJson(response) {
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

function getSessionKey(datasetId, name) {
  return `react-quiz-progress:${datasetId}:${name.trim().toLocaleLowerCase()}`;
}

export default function QuizApp() {
  // State quản lý dữ liệu bộ đề
  const [datasetIds, setDatasetIds] = useState(["1"]);
  const [datasetId, setDatasetId] = useState("1");
  const [questions, setQuestions] = useState({});
  const [answers, setAnswers] = useState({});
  const [reasons, setReasons] = useState({});
  const [questionIds, setQuestionIds] = useState([]);

  // State quản lý phiên làm bài
  const [index, setIndex] = useState(0);
  const [progress, setProgress] = useState({});
  const [participantName, setParticipantName] = useState("");
  const [participantCollapsed, setParticipantCollapsed] = useState(false);
  const [activeSession, setActiveSession] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // State giao diện và đồng hồ
  const [theme, setTheme] = useState("light");
  const [hours, setHours] = useState("0");
  const [minutes, setMinutes] = useState("30");
  const [remainingSeconds, setRemainingSeconds] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  // State tải dữ liệu
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Đọc theme sau khi component đã chạy trên trình duyệt
  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY) || "light";
    setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem(THEME_KEY, theme);
  }, [theme]);

  // Đọc danh sách bộ đề từ manifest.json
  useEffect(() => {
    fetch(`${RES_PATH}manifest.json`)
      .then(checkJson)
      .then((manifest) => {
        const ids = (manifest.datasets || []).map(String);
        if (!ids.length) throw new Error("manifest.json chưa có dataset nào.");
        setDatasetIds(ids);
        setDatasetId(ids[0]);
      })
      .catch((e) => setError(e.message));
  }, []);

  // Tải câu hỏi, đáp án và giải thích theo bộ đề được chọn
  useEffect(() => {
    if (!datasetId) return undefined;

    let cancelled = false;
    setLoading(true);
    setError("");
    setIndex(0);
    setProgress({});
    setActiveSession(false);
    setShowSummary(false);

    Promise.all([
      fetch(`${RES_PATH}question_${datasetId}.json`).then(checkJson),
      fetch(`${RES_PATH}answer_${datasetId}.json`).then(checkJson),
      fetch(`${RES_PATH}resionable_${datasetId}.json`).then(checkJson),
    ])
      .then(([questionData, answerData, reasonData]) => {
        if (cancelled) return;
        setQuestions(questionData);
        setAnswers(answerData);
        setReasons(reasonData);
        setQuestionIds(Object.keys(questionData).sort((a, b) => Number(a) - Number(b)));
        setLoading(false);
      })
      .catch((e) => {
        if (!cancelled) {
          setError(`Không tải được bộ câu hỏi ${datasetId}: ${e.message}`);
          setLoading(false);
        }
      });

    return () => { cancelled = true; };
  }, [datasetId]);

  // Đồng hồ đếm ngược
  useEffect(() => {
    if (!timerRunning) return undefined;

    const interval = window.setInterval(() => {
      setRemainingSeconds((current) => {
        if (current <= 1) {
          window.clearInterval(interval);
          setTimerRunning(false);
          window.setTimeout(() => window.alert("Đã hết thời gian làm bài!"), 0);
          return 0;
        }
        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(interval);
  }, [timerRunning]);

  // Tự động lưu tiến độ theo tên và bộ đề
  useEffect(() => {
    if (!activeSession || !participantName.trim()) return;
    localStorage.setItem(
      getSessionKey(datasetId, participantName),
      JSON.stringify({ progress, index })
    );
  }, [progress, index, activeSession, participantName, datasetId]);

  const questionId = questionIds[index];
  const currentQuestion = questionId ? questions[questionId] : null;
  const correctAnswers = questionId ? (answers[questionId] || []) : [];
  const currentReason = questionId ? (reasons[questionId] || {}) : {};
  const currentRecord = questionId
    ? (progress[questionId] || { selected: [], submitted: false })
    : { selected: [], submitted: false };

  const selected = currentRecord.selected || [];
  const submitted = Boolean(currentRecord.submitted);
  const isMulti = ["multi", "mutil"].includes(String(currentQuestion?.type || "").toLowerCase());

  const isCorrect = useMemo(() => {
    if (!submitted) return false;
    const chosen = [...selected].sort();
    const correct = [...correctAnswers].sort();
    return chosen.length === correct.length && chosen.every((value, i) => value === correct[i]);
  }, [submitted, selected, correctAnswers]);

  const stats = useMemo(() => {
    let correct = 0;
    let wrong = 0;

    for (const id of questionIds) {
      const record = progress[id];
      if (!record?.submitted) continue;

      const chosen = [...(record.selected || [])].sort();
      const expected = [...(answers[id] || [])].sort();

      if (chosen.length === expected.length && chosen.every((value, i) => value === expected[i])) {
        correct += 1;
      } else {
        wrong += 1;
      }
    }

    return { correct, wrong, unanswered: questionIds.length - correct - wrong };
  }, [progress, questionIds, answers]);

  function beginSession() {
    if (!participantName.trim()) {
      window.alert("Bạn hãy nhập tên trước khi bắt đầu.");
      return;
    }

    const saved = localStorage.getItem(getSessionKey(datasetId, participantName));

    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setProgress(parsed.progress || {});
        setIndex(Math.min(parsed.index || 0, Math.max(questionIds.length - 1, 0)));
      } catch {
        setProgress({});
        setIndex(0);
      }
    } else {
      setProgress({});
      setIndex(0);
    }

    setShowSummary(false);
    setActiveSession(true);
  }

  function updateCurrent(selectedOptions, isSubmitted = false) {
    setProgress((old) => ({
      ...old,
      [questionId]: { selected: selectedOptions, submitted: isSubmitted, skipped: false },
    }));
  }

  function choose(option) {
    if (submitted || !activeSession) return;

    const next = isMulti
      ? (selected.includes(option) ? selected.filter((item) => item !== option) : [...selected, option])
      : [option];

    updateCurrent(next, false);
  }

  function submitAnswer() {
    if (!selected.length || !activeSession) return;
    updateCurrent(selected, true);
  }

  function nextQuestion() {
    if (index < questionIds.length - 1) setIndex((current) => current + 1);
  }

  function skipQuestion() {
    setProgress((old) => ({
      ...old,
      [questionId]: {
        ...(old[questionId] || { selected: [], submitted: false }),
        skipped: true,
      },
    }));

    if (index < questionIds.length - 1) setIndex((current) => current + 1);
    else setShowSummary(true);
  }

  function startTimer() {
    const total = Math.max(0, Number(hours || 0) * 3600 + Number(minutes || 0) * 60);

    if (!total) {
      window.alert("Hãy nhập thời lượng lớn hơn 0.");
      return;
    }

    setRemainingSeconds(total);
    setTimerRunning(true);
  }

  function resetTimer() {
    setTimerRunning(false);
    setRemainingSeconds(0);
  }

  function restartSession() {
    setProgress({});
    setIndex(0);
    setShowSummary(false);
    setActiveSession(true);
  }

  if (loading) {
    return <main className="shell"><div className="panel">Đang tải câu hỏi...</div></main>;
  }

  if (error) {
    return (
      <main className="shell">
        <div className="panel error">
          {error}
          <p>Kiểm tra tên file và đường dẫn trong thư mục public/res/.</p>
        </div>
      </main>
    );
  }

  if (!currentQuestion) {
    return <main className="shell"><div className="panel">Không có câu hỏi trong bộ dữ liệu này.</div></main>;
  }

  return (
    <main className="shell">
      <QuizHeader
        theme={theme}
        setTheme={setTheme}
        datasetId={datasetId}
        datasetIds={datasetIds}
        setDatasetId={setDatasetId}
      />

      <div className="top-tools-grid">
        <ParticipantCard
          participantName={participantName}
          setParticipantName={(value) => {
            setParticipantName(value);
            setActiveSession(false);
          }}
          participantCollapsed={participantCollapsed}
          setParticipantCollapsed={setParticipantCollapsed}
          activeSession={activeSession}
          beginSession={beginSession}
        />

        <TimerCard
          hours={hours}
          setHours={setHours}
          minutes={minutes}
          setMinutes={setMinutes}
          remainingSeconds={remainingSeconds}
          timerRunning={timerRunning}
          startTimer={startTimer}
          setTimerRunning={setTimerRunning}
          resetTimer={resetTimer}
        />
      </div>

      {!activeSession ? (
        <WelcomePanel />
      ) : showSummary ? (
        <SummaryPanel
          participantName={participantName}
          datasetId={datasetId}
          questionCount={questionIds.length}
          stats={stats}
          progress={progress}
          questionIds={questionIds}
          setIndex={setIndex}
          setShowSummary={setShowSummary}
          restartSession={restartSession}
        />
      ) : (
        <QuizQuestion
          participantName={participantName}
          stats={stats}
          questionIds={questionIds}
          progress={progress}
          index={index}
          setIndex={setIndex}
          currentQuestion={currentQuestion}
          isMulti={isMulti}
          selected={selected}
          submitted={submitted}
          correctAnswers={correctAnswers}
          currentReason={currentReason}
          isCorrect={isCorrect}
          choose={choose}
          submitAnswer={submitAnswer}
          skipQuestion={skipQuestion}
          nextQuestion={nextQuestion}
          setShowSummary={setShowSummary}
        />
      )}

      <footer>Tiến độ được lưu cục bộ trên trình duyệt. Đáp án và giải thích được tải từ các tệp JSON trong thư mục res.</footer>
    </main>
  );
}
