"use client";

// Error boundaries must be Client Components because they use an onClick handler.
export default function Error({ error, reset }) {
  return (
    <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-center">
      <h2 className="text-xl font-semibold text-red-800">Something went wrong</h2>
      <p className="mt-2 text-sm text-red-700">{error.message}</p>
      <button
        type="button"
        onClick={reset}
        className="mt-4 rounded bg-red-700 px-4 py-2 text-sm text-white"
      >
        Try again
      </button>
    </div>
  );
}
