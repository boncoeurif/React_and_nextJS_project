import Link from "next/link";
import { notFound } from "next/navigation";
import { subjects } from "@/data/subjects";
import FollowButton from "@/components/FollowButton";

// Dynamic route: the folder [id] matches /subjects/mathematics, /subjects/physics, etc.
// In Next.js 15 and 16, params is a Promise, so we use "await params".
export default async function SubjectDetailPage({ params }) {
  const { id } = await params;
  const subject = subjects.find((item) => item.id === id);

  if (!subject) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link href="/subjects" className="text-sm text-indigo-700 hover:underline">
        ← Back to subjects
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-4 rounded-2xl bg-indigo-700 p-6 text-white">
        <div>
          <h1 className="text-3xl font-bold">{subject.title}</h1>
          <p className="mt-2 text-indigo-100">{subject.description}</p>
        </div>
        <FollowButton subjectId={subject.id} />
      </div>

      <section>
        <h2 className="text-2xl font-semibold">Topics and materials</h2>
        <div className="mt-4 grid gap-4">
          {subject.topics.map((topic, index) => (
            <article
              key={topic.title}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-lg font-semibold text-indigo-700">
                {index + 1}. {topic.title}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-700">
                {topic.summary}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {topic.material}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/practice"
          className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
        >
          Practise questions
        </Link>
        <Link
          href="/quiz"
          className="rounded-lg border border-indigo-600 px-4 py-2 text-sm font-medium text-indigo-700 hover:bg-indigo-50"
        >
          Take a quiz
        </Link>
      </div>
    </div>
  );
}
