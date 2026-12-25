"use client";

import { useState } from "react";
import { subjects } from "@/data/subjects";
import SubjectCard from "@/components/SubjectCard";

// Client Component: it uses useState for the search box and the subject filter.
export default function SubjectsPage() {
  const [query, setQuery] = useState("");
  const [chosenSubject, setChosenSubject] = useState("all");

  // Filter the list: chosen subject AND search text (title, description or topic title)
  const shown = subjects.filter((subject) => {
    const matchesSubject =
      chosenSubject === "all" || subject.id === chosenSubject;
    const topicTitles = subject.topics.map((topic) => topic.title).join(" ");
    const searchable = (
      subject.title +
      " " +
      subject.description +
      " " +
      topicTitles
    ).toLowerCase();
    return matchesSubject && searchable.includes(query.toLowerCase());
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Subjects and learning materials</h1>
        <p className="mt-2 text-slate-600">
          Search for a subject or a topic, then open a subject to read its three topics.
        </p>
      </div>

      {/* Search box and filter: controlled inputs + a change event */}
      <div className="grid gap-3 rounded-xl bg-white p-4 shadow-sm sm:grid-cols-2">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search a subject or topic…"
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        />
        <select
          value={chosenSubject}
          onChange={(e) => setChosenSubject(e.target.value)}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm"
        >
          <option value="all">All subjects</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.title}
            </option>
          ))}
        </select>
      </div>

      {/* TODO (YOUR WORK): add a second filter here, for example by number of topics,
          or highlight the topic that matched the search text. */}

      {shown.length === 0 ? (
        <p className="rounded-xl bg-white p-6 text-center text-slate-500">
          No subject or topic matches your search.
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {shown.map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      )}
    </div>
  );
}
