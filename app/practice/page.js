"use client";

import { useState } from "react";
import { questions } from "@/data/questions";
import { subjects } from "@/data/subjects";
import QuizQuestion from "@/components/QuizQuestion";

// Practice: browse exam-style questions, filter them, and check one answer at a time.
export default function PracticePage() {
  const [query, setQuery] = useState("");
  const [subjectFilter, setSubjectFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");
  const [picked, setPicked] = useState({}); // { [questionId]: optionIndex }

  const shown = questions.filter((question) => {
    const matchesSubject =
      subjectFilter === "all" || question.subjectId === subjectFilter;
    const matchesDifficulty =
      difficultyFilter === "all" || question.difficulty === difficultyFilter;
    const matchesText = question.text.toLowerCase().includes(query.toLowerCase());
    return matchesSubject && matchesDifficulty && matchesText;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">National examination practice</h1>
        <p className="mt-2 text-slate-600">
          Choose an option to reveal the correct answer. Use the search box and
          filters to find a question quickly.
        </p>
      </div>

      <div className="grid gap-3 rounded-xl bg-white p-4 shadow-sm sm:grid-cols-3">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a question…"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={subjectFilter}
          onChange={(e) => setSubjectFilter(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="all">All subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.title}
            </option>
          ))}
        </select>
        <select
          value={difficultyFilter}
          onChange={(e) => setDifficultyFilter(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="all">All difficulties</option>
          <option value="easy">Easy</option>
          <option value="medium">Medium</option>
          <option value="hard">Hard</option>
        </select>
      </div>

      <p className="text-sm text-slate-600">Showing {shown.length} questions</p>

      {/* TODO (YOUR WORK): add a "Clear my answers" button that resets picked to {}. */}

      <div className="grid gap-4">
        {shown.map((question) => (
          <QuizQuestion
            key={question.id}
            question={question}
            selected={picked[question.id]}
            onSelect={(optionIndex) =>
              setPicked({ ...picked, [question.id]: optionIndex })
            }
            showAnswer={picked[question.id] !== undefined}
          />
        ))}
      </div>
    </div>
  );
}
