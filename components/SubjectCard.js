import Link from "next/link";

// Props are values passed from a parent component to this component.
export default function SubjectCard({ subject }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="text-xl font-semibold text-indigo-700">{subject.title}</h2>
      <p className="mt-2 text-sm text-slate-600">{subject.description}</p>
      <p className="mt-3 text-xs text-slate-500">
        {subject.topics.length} topics ·{" "}
        {subject.topics.map((topic) => topic.title).join(", ")}
      </p>
      <Link
        href={"/subjects/" + subject.id}
        className="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
      >
        Open subject
      </Link>
    </div>
  );
}
