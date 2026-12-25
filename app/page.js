import Link from "next/link";
import { subjects } from "@/data/subjects";
import SubjectCard from "@/components/SubjectCard";

// Homepage at the root URL "/". Server Component: it reads data directly.
export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="rounded-2xl bg-indigo-700 p-8 text-white">
        <h1 className="text-3xl font-bold sm:text-4xl">
          Smart School Learning and Examination Revision
        </h1>
        <p className="mt-3 max-w-2xl text-indigo-100">
          Read your subjects, practise national examination questions, take a quiz
          with automatic marking, and follow your progress on one page.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/subjects"
            className="rounded-lg bg-white px-5 py-2 text-sm font-semibold text-indigo-700"
          >
            Browse subjects
          </Link>
          <Link
            href="/quiz"
            className="rounded-lg border border-white px-5 py-2 text-sm font-semibold text-white"
          >
            Start a quiz
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">How to start</h2>
        <ol className="mt-3 grid gap-3 sm:grid-cols-3">
          <li className="rounded-xl bg-white p-4 text-sm shadow-sm">
            1. Open a subject and read its topics.
          </li>
          <li className="rounded-xl bg-white p-4 text-sm shadow-sm">
            2. Practise questions in Practice or take a Quiz.
          </li>
          <li className="rounded-xl bg-white p-4 text-sm shadow-sm">
            3. Check your scores on the Dashboard.
          </li>
        </ol>
      </section>

      <section>
        <h2 className="text-2xl font-semibold">Subjects</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {subjects.slice(0, 2).map((subject) => (
            <SubjectCard key={subject.id} subject={subject} />
          ))}
        </div>
      </section>
    </div>
  );
}
