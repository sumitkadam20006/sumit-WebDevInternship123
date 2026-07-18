import { useState, useEffect } from "react";
import { questions } from "./questions";

function QuizApp() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [finished, setFinished] = useState(false);
  const [seconds, setSeconds] = useState(30);

  useEffect(() => {
    if (finished) return;

    if (seconds === 0) {
      nextQuestion();
      return;
    }

    const timer = setTimeout(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [seconds]);

  function handleSelect(option) {
    if (selected) return;

    setSelected(option);

    if (option === questions[index].answer) {
      setScore(score + 1);
    }

    setTimeout(() => {
      nextQuestion();
    }, 1000);
  }

  function nextQuestion() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setSelected(null);
      setSeconds(30);
    } else {
      setFinished(true);
    }
  }

  if (finished) {
    return (
      <div className="quiz-container">
        <h2>🎉 Quiz Completed</h2>

        <h3>
          Your Score : {score} / {questions.length}
        </h3>

        <button onClick={() => window.location.reload()}>
          Restart Quiz
        </button>
      </div>
    );
  }

  const q = questions[index];
  const labels = ["A", "B", "C", "D"];

  return (
    <div className="quiz-container">

      <h1>Pune Quiz App</h1>

      <h3>
        Question {index + 1} / {questions.length}
      </h3>

     <p className="timer-text">
  ⏰ Time Left : {seconds}s
</p>

<div className="timer">
  <div
    className="timer-bar"
    style={{ width: `${(seconds / 30) * 100}%` }}
  ></div>
</div>

      <h2>{q.text}</h2>

      <div className="options">
        {q.options.map((option, i) => {

          let className = "";

          if (selected) {
            if (option === q.answer) className = "correct";
            else if (option === selected) className = "wrong";
          }

          return (
            <button
              key={option}
              className={className}
              onClick={() => handleSelect(option)}
            >
              <strong>{labels[i]})</strong> {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default QuizApp;