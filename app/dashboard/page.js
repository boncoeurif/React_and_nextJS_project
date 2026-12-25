"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { subjects } from "@/data/subjects";
import ProgressBar from "@/components/ProgressBar";

// useEffect reads localStorage after the component renders (browser only).
export default function DashboardPage() {
  const [user, setUser] = useState(null);
  const [followed, setFollowed] = useState([]);
  const [results, setResults] = useState([]);

  useEffect(() => {
    const savedUser = localStorage.getItem("ssCurrentUser");
    setUser(savedUser ? JSON.parse(savedUser) : null);
    setFollowed(JSON.parse(localStorage.getItem("ssFollowed") || "[]"));
    setResults(JSON.parse(localStorage.getItem("ssResults") || "[]"));
  }, []);

  function subjectName(id) {
    const subject = subjects.find((item) => item.id === id);
    return subject ? subject.title : id;
  }

  // Best score achieved for each subject that has at least one quiz result.
  const bestScores = {};
  results.forEach((result) => {
    if (
      bestScores[result.subjectId] === undefined ||
      result.score > bestScores[result.subjectId]
    ) {
      bestScores[result.subjectId] = result.score;
    }
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">My dashboard</h1>
        <p className="mt-2 text-slate-600">
          {user
            ? `Welcome back, ${user.name}! Here is your saved progress.`
            : "Your results are saved in this browser. Log in to see your name here."}
        </p>
        {!user && (
          <Link
            href="/login"
            className="mt-2 inline-block text-sm font-medium text-indigo-700 hover:underline"
          >
            Go to Login / Register →
          </Link>
        )}
      </div>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Subjects followed</h2>
        {followed.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">
            You have not followed any subject yet. Open a subject and click
            &ldquo;Follow this subject&rdquo;.
          </p>
        ) : (
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {followed.map((id) => (
              <li key={id}>
                <Link
                  href={"/subjects/" + id}
                  className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-indigo-700 hover:bg-indigo-50"
                >
                  {subjectName(id)} →
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Progress by subject</h2>
        {Object.keys(bestScores).length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">
            Complete a quiz to see your best score here.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {Object.keys(bestScores).map((id) => (
              <ProgressBar
                key={id}
                label={"Best score — " + subjectName(id)}
                value={bestScores[id]}
              />
            ))}
          </div>
        )}
      </section>

      <section className="rounded-xl bg-white p-5 shadow-sm">
        <h2 className="text-xl font-semibold">Quiz result history</h2>
        {results.length === 0 ? (
          <p className="mt-2 text-sm text-slate-500">No quiz results yet.</p>
        ) : (
          <ul className="mt-3 divide-y divide-slate-100">
            {results.map((result, index) => (
              <li
                key={index}
                className="flex flex-wrap justify-between gap-2 py-2 text-sm"
              >
                <span>{subjectName(result.subjectId)}</span>
                <span className="font-semibold text-indigo-700">
                  {result.score}%
                </span>
                <span className="text-slate-500">{result.date}</span>
              </li>
            ))}
          </ul>
        )}
        {/* TODO (YOUR WORK): add a "Clear history" button that removes ssResults. */}
      </section>
    </div>
  );
}
