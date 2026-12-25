"use client";

import { useState } from "react";
import { questions } from "@/data/questions";
import { subjects } from "@/data/subjects";
import QuizQuestion from "@/components/QuizQuestion";
import ProgressBar from "@/components/ProgressBar";

// Interactive quiz with automatic marking and saved progress.
export default function QuizPage() {
  const [subjectId, setSubjectId] = useState("mathematics");
  const [answers, setAnswers] = useState({}); // { [questionId]: optionIndex }
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState("");

  // Only the questions of the chosen subject are in this quiz.
  const quizQuestions = questions.filter((q) => q.subjectId === subjectId);
  const answeredCount = Object.keys(answers).length;
  const answeredPercent = Math.round(
    (answeredCount / quizQuestions.length) * 100
  );

  function changeSubject(newId) {
    setSubjectId(newId);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setMessage("");
  }

  function selectAnswer(questionId, optionIndex) {
    if (submitted) return; // lock the answers after submitting
    setAnswers({ ...answers, [questionId]: optionIndex });
  }

  function submitQuiz() {
    // Count how many selected options equal the correct index.
    const correct = quizQuestions.filter(
      (q) => answers[q.id] === q.correctIndex
    ).length;
    const percent = Math.round((correct / quizQuestions.length) * 100);
    setScore(percent);
    setSubmitted(true);

    // Save this result in the browser's localStorage.
    const oldResults = JSON.parse(localStorage.getItem("ssResults") || "[]");
    const newResult = {
      subjectId: subjectId,
      score: percent,
      date: new Date().toLocaleString(),
    };
    localStorage.setItem("ssResults", JSON.stringify([...oldResults, newResult]));
    setMessage("Quiz marked and result saved to your browser.");
  }

  function tryAgain() {
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setMessage("");
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Interactive quiz</h1>
        <p className="mt-2 text-slate-600">
          Answer the questions, press Submit, then see your score and the correct
          answers.
        </p>
      </div>

      <div className="rounded-xl bg-white p-4 shadow-sm">
        <label className="block text-sm font-medium" htmlFor="quiz-subject">
          Choose a subject
        </label>
        <select
          id="quiz-subject"
          value={subjectId}
          onChange={(e) => changeSubject(e.target.value)}
          className="mt-2 w-full max-w-xs rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.title}
            </option>
          ))}
        </select>

        <div className="mt-4">
          <ProgressBar
            value={submitted ? score : answeredPercent}
            label={submitted ? "Your score" : "Questions answered"}
          />
        </div>
      </div>

      {/* TODO (YOUR WORK): pick 5 random questions instead of all of them,
          or add a countdown timer with useState and useEffect. */}

      <div className="grid gap-4">
        {quizQuestions.map((question) => (
          <QuizQuestion
            key={question.id}
            question={question}
            selected={answers[question.id]}
            onSelect={(optionIndex) => selectAnswer(question.id, optionIndex)}
            showAnswer={submitted}
          />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {!submitted ? (
          <button
            type="button"
            onClick={submitQuiz}
            disabled={answeredCount === 0}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white disabled:bg-slate-300"
          >
            Submit quiz
          </button>
        ) : (
          <button
            type="button"
            onClick={tryAgain}
            className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white"
          >
            Try again
          </button>
        )}
        {message && <p className="text-sm text-green-700">{message}</p>}
      </div>

      {submitted && (
        <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-5">
          <h2 className="text-xl font-bold text-indigo-800">
            Your score: {score}%
          </h2>
          <p className="mt-1 text-sm text-indigo-700">
            {quizQuestions.filter((q) => answers[q.id] === q.correctIndex).length}{" "}
            correct out of {quizQuestions.length} questions.
          </p>
        </div>
      )}
    </div>
  );
}
