
import { useState } from "react";
import {
  ClipboardCheck,
  Clock,
  Trophy,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  BrainCircuit,
  XCircle
} from "lucide-react";

import "./Student.css";

const quizzes = [
  {
    id: 1,
    title: "UI/UX Design Fundamentals",
    category: "Fundamentals",
    description: "Test your understanding of UI and UX design concepts.",
    difficulty: "Beginner",
    questions: [
      {
        question: "What does UX stand for?",
        options: [
          "User Extension",
          "User Experience",
          "Universal Exchange",
          "User Execution"
        ],
        answer: 1,
        explanation: "UX stands for User Experience, which focuses on how users interact with a product."
      },
      {
        question: "What is the primary goal of UI design?",
        options: [
          "Database management",
          "Server optimization",
          "Creating usable and visually clear interfaces",
          "Increasing code complexity"
        ],
        answer: 2,
        explanation: "UI design focuses on creating clear, attractive and usable interfaces."
      },
      {
        question: "What is a wireframe?",
        options: [
          "A basic layout of an interface",
          "A database table",
          "A programming language",
          "A final deployment"
        ],
        answer: 0,
        explanation: "A wireframe represents the basic structure and layout of an interface."
      }
    ]
  },
  {
    id: 2,
    title: "Visual Hierarchy",
    category: "Design Principles",
    description: "Practice visual hierarchy, spacing and layout principles.",
    difficulty: "Intermediate",
    questions: [
      {
        question: "Which element usually attracts attention first?",
        options: [
          "Small low-contrast text",
          "Large high-contrast headings",
          "Hidden buttons",
          "Empty containers"
        ],
        answer: 1,
        explanation: "Size and contrast help important elements attract attention."
      },
      {
        question: "What is the purpose of whitespace?",
        options: [
          "To waste space",
          "To hide information",
          "To improve readability and organization",
          "To increase loading time"
        ],
        answer: 2,
        explanation: "Whitespace separates content and improves readability."
      },
      {
        question: "Which principle groups related elements together?",
        options: [
          "Proximity",
          "Encryption",
          "Compilation",
          "Authentication"
        ],
        answer: 0,
        explanation: "Proximity helps users understand relationships between nearby elements."
      }
    ]
  },
  {
    id: 3,
    title: "Accessibility and Usability",
    category: "Accessibility",
    description: "Understand inclusive design and accessibility standards.",
    difficulty: "Intermediate",
    questions: [
      {
        question: "Why is color contrast important?",
        options: [
          "To increase file size",
          "To improve readability",
          "To remove navigation",
          "To reduce functionality"
        ],
        answer: 1,
        explanation: "Sufficient contrast helps users distinguish text from its background."
      },
      {
        question: "What is alternative text used for?",
        options: [
          "Styling buttons",
          "Connecting databases",
          "Describing images to users",
          "Creating passwords"
        ],
        answer: 2,
        explanation: "Alternative text communicates the meaning of images to screen reader users."
      },
      {
        question: "Which feature improves keyboard accessibility?",
        options: [
          "Visible focus indicators",
          "Removing all buttons",
          "Disabling keyboard navigation",
          "Using images for all text"
        ],
        answer: 0,
        explanation: "Visible focus indicators help keyboard users identify the currently focused element."
      }
    ]
  }
];

export default function Quizzes() {
  const [activeQuiz, setActiveQuiz] = useState(null);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [finished, setFinished] = useState(false);
  const [results, setResults] = useState({});

  function startQuiz(quiz) {
    setActiveQuiz(quiz);
    setCurrent(0);
    setAnswers({});
    setFinished(false);
  }

  function submitQuiz() {
    if (Object.keys(answers).length !== activeQuiz.questions.length) {
      return;
    }

    const correct = activeQuiz.questions.filter(
      (question, index) => answers[index] === question.answer
    ).length;

    const percentage = Math.round(
      (correct / activeQuiz.questions.length) * 100
    );

    setResults(previous => ({
      ...previous,
      [activeQuiz.id]: percentage
    }));

    setFinished(true);
  }

  const completed = Object.keys(results).length;

  const average = completed
    ? Math.round(
        Object.values(results).reduce((a, b) => a + b, 0) / completed
      )
    : 0;

  const best = completed
    ? Math.max(...Object.values(results))
    : 0;

  if (activeQuiz && finished) {
    const score = results[activeQuiz.id];

    return (
      <div className="sq-page">
        <div className="sq-result">
          <Trophy size={55} />

          <h1>Quiz Completed!</h1>
          <p>{activeQuiz.title}</p>

          <div className="sq-result-score">
            {score}%
          </div>

          <h3>
            {score >= 70
              ? "Great work! Keep learning."
              : "Keep practicing and try again."}
          </h3>

          <div className="sq-result-actions">
            <button
              className="sq-secondary"
              onClick={() => setActiveQuiz(null)}
            >
              <ArrowLeft size={17} />
              All Quizzes
            </button>

            <button
              className="sq-primary"
              onClick={() => startQuiz(activeQuiz)}
            >
              <RotateCcw size={17} />
              Retake Quiz
            </button>
          </div>
        </div>

        <h2 className="sq-review-title">
          Answer Review
        </h2>

        {activeQuiz.questions.map((question, index) => {
          const correct = answers[index] === question.answer;

          return (
            <div className="sq-review-card" key={index}>
              <div className="sq-review-heading">
                {correct
                  ? <CheckCircle2 color="#059669" />
                  : <XCircle color="#dc2626" />}

                <h3>{index + 1}. {question.question}</h3>
              </div>

              <p>
                Your answer: {question.options[answers[index]]}
              </p>

              <p className="sq-correct">
                Correct answer: {question.options[question.answer]}
              </p>

              <div className="sq-explanation">
                {question.explanation}
              </div>
            </div>
          );
        })}
      </div>
    );
  }

  if (activeQuiz) {
    const question = activeQuiz.questions[current];
    const total = activeQuiz.questions.length;

    return (
      <div className="sq-page">
        <button
          className="sq-secondary"
          onClick={() => {
            if (window.confirm("Leave this quiz? Your current answers will be lost.")) {
              setActiveQuiz(null);
            }
          }}
        >
          <ArrowLeft size={18} />
          Back to Quizzes
        </button>

        <div className="sq-question-card">

          <h2>{activeQuiz.title}</h2>

          <div className="sq-question-progress">
            <span>Question {current + 1} of {total}</span>
            <span>{Object.keys(answers).length}/{total} answered</span>
          </div>

          <div className="sq-track">
            <div
              style={{
                width: `${Object.keys(answers).length / total * 100}%`
              }}
            />
          </div>

          <h2 className="sq-question">
            {question.question}
          </h2>

          <div className="sq-options">
            {question.options.map((option, index) => (
              <button
                key={index}
                className={
                  answers[current] === index
                    ? "sq-option selected"
                    : "sq-option"
                }
                aria-pressed={answers[current] === index}
                onClick={() =>
                  setAnswers(previous => ({
                    ...previous,
                    [current]: index
                  }))
                }
              >
                <span>{String.fromCharCode(65 + index)}</span>
                {option}
              </button>
            ))}
          </div>

          <div className="sq-navigation">
            <button
              className="sq-secondary"
              disabled={current === 0}
              onClick={() => setCurrent(current - 1)}
            >
              <ArrowLeft size={17} />
              Previous
            </button>

            {current < total - 1 ? (
              <button
                className="sq-primary"
                disabled={answers[current] === undefined}
                onClick={() => setCurrent(current + 1)}
              >
                Next Question
                <ArrowRight size={17} />
              </button>
            ) : (
              <button
                className="sq-primary"
                disabled={Object.keys(answers).length !== total}
                onClick={submitQuiz}
              >
                Submit Quiz
                <CheckCircle2 size={17} />
              </button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="sq-page">

      <div className="sq-heading">
        <h1>Practice Quizzes</h1>
        <p>Test your knowledge and strengthen your design skills.</p>
      </div>

      <div className="sq-demo">
        Demo mode — sample practice questions and local quiz results.
      </div>

      <div className="sq-stats">
        {[
          ["Available Quizzes", quizzes.length, ClipboardCheck],
          ["Completed Quizzes", completed, CheckCircle2],
          ["Average Score", `${average}%`, BrainCircuit],
          ["Best Score", `${best}%`, Trophy]
        ].map(([label, value, Icon]) => (
          <div className="sq-stat" key={label}>
            <div className="sq-icon">
              <Icon size={24} />
            </div>
            <p>{label}</p>
            <h2>{value}</h2>
          </div>
        ))}
      </div>

      <div className="sq-grid">
        {quizzes.map(quiz => (
          <article className="sq-card" key={quiz.id}>

            <div className="sq-card-top">
              <div className="sq-icon">
                <ClipboardCheck size={26} />
              </div>

              <span className="sq-difficulty">
                {quiz.difficulty}
              </span>
            </div>

            <small>{quiz.category}</small>
            <h3>{quiz.title}</h3>
            <p>{quiz.description}</p>

            <div className="sq-meta">
              <span>
                <ClipboardCheck size={16} />
                {quiz.questions.length} Questions
              </span>

              <span>
                <Clock size={16} />
                Self-paced
              </span>
            </div>

            {results[quiz.id] !== undefined && (
              <div className="sq-previous-score">
                <CheckCircle2 size={17} />
                Latest Score: {results[quiz.id]}%
              </div>
            )}

            <button
              className="sq-start"
              onClick={() => startQuiz(quiz)}
            >
              {results[quiz.id] !== undefined
                ? "Retake Quiz"
                : "Start Quiz"}

              <ArrowRight size={18} />
            </button>
          </article>
        ))}
      </div>
    </div>
  );
}
