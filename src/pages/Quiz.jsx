import { useState } from "react";

function Quiz() {
  const questions = [
    {
      question: "HTML stands for?",
      options: [
        "Hyper Text Markup Language",
        "High Text Machine Language",
        "Hyper Transfer Markup Language",
        "Home Tool Markup Language",
      ],
      answer: "Hyper Text Markup Language",
    },
    {
      question: "CSS is used for?",
      options: [
        "Styling Web Pages",
        "Database",
        "Programming",
        "Operating System",
      ],
      answer: "Styling Web Pages",
    },
    {
      question: "JavaScript is a?",
      options: [
        "Programming Language",
        "Database",
        "Operating System",
        "Browser",
      ],
      answer: "Programming Language",
    },
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);

  const handleAnswer = async (option) => {
    let newScore = score;

    if (option === questions[currentQuestion].answer) {
      newScore++;
      setScore(newScore);
    }

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const percentage = (newScore / questions.length) * 100;

      const user = JSON.parse(localStorage.getItem("user"));
      const enrollmentId = localStorage.getItem("enrollmentId");

      await fetch("http://localhost:5000/api/quiz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          user: user._id,
          course: localStorage.getItem("courseId"),
          score: percentage,
        }),
      });
      await fetch(`http://localhost:5000/api/enrollments/${enrollmentId}`, {
  method: "PUT",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    progress: percentage >= 70 ? 100 : 75,
  }),
});

      if (percentage >= 70) {
        alert(`🎉 Passed! Score: ${percentage}%`);
      } else {
        alert(`❌ Failed! Score: ${percentage}%`);
      }
    }
  };

  return (
    <div className="page-container">
      <h1>📝 Quiz</h1>

      <div className="quiz-card">
        <h3>{questions[currentQuestion].question}</h3>

        {questions[currentQuestion].options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(option)}
            style={{
              display: "block",
              width: "100%",
              margin: "10px 0",
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Quiz;