import { useState, useEffect } from "react";
import "./App.css";

const questions = [
  "Write a function to reverse a string in JavaScript.",
  "Create a counter component in React with increment & decrement.",
  "Explain the difference between useEffect and useLayoutEffect.",
];

function App() {
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(300); // 300 seconds per question
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);

  // Timer logic
  useEffect(() => {
    if (finished) return;
    if (timeLeft === 0) {
      handleNext();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, finished]);

  const handleNext = () => {
    setAnswers({ ...answers, [currentQ]: answers[currentQ] || "" });
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
      setTimeLeft(300);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    setFinished(true);
    console.log("User Answers:", answers);
    alert("Test Completed! Check console for answers.");
  };

  const handleAnswerChange = (e) => {
    setAnswers({ ...answers, [currentQ]: e.target.value });
  };

  return (
    <div className="container">
      <h1>ReactJS Moderate Test</h1>

      {!finished ? (
        <div id="quiz">
          <div className="flex">
            <p>{`Question ${currentQ + 1}/${questions.length}`}</p>
            <p className="timer">⏳ {timeLeft}s</p>
          </div>

          {/* Prevent copy on question */}
          <p
            className="question"
            onCopy={(e) => e.preventDefault()}
          >
            {questions[currentQ]}
          </p>

          {/* Prevent paste in textarea */}
          <textarea
            rows="10"
            placeholder="Write your answer here..."
            value={answers[currentQ] || ""}
            onChange={handleAnswerChange}
            onPaste={(e) => e.preventDefault()}
          />

          <div className="flex">
            <button className="skip" onClick={handleNext}>Skip</button>
            {currentQ === questions.length - 1 ? (
              <button className="finish" onClick={finishTest}>Finish</button>
            ) : (
              <button className="next" onClick={handleNext}>Next</button>
            )}
          </div>
        </div>
      ) : (
        <div className="result">✅ You have completed the test!</div>
      )}
    </div>
  );
}
//
export default App;