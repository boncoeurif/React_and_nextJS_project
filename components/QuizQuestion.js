// Reused in both /practice and /quiz.
// Props: question, selected (option index or undefined), onSelect (function), showAnswer (true/false)
export default function QuizQuestion({
  question,
  selected,
  onSelect,
  showAnswer = false,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded bg-slate-100 px-2 py-0.5 text-xs uppercase text-slate-600">
          {question.difficulty}
        </span>
        <span className="text-xs text-slate-400">Question {question.id}</span>
      </div>

      <h3 className="mt-3 font-medium text-slate-900">{question.text}</h3>

      <div className="mt-4 grid gap-2">
        {question.options.map((option, index) => {
          let style =
            "border-slate-200 bg-white hover:border-indigo-400 text-slate-800";

          // Conditional rendering: change the colour after the answer is shown.
          if (showAnswer && index === question.correctIndex) {
            style = "border-green-500 bg-green-50 text-green-900";
          } else if (showAnswer && index === selected) {
            style = "border-red-500 bg-red-50 text-red-900";
          } else if (index === selected) {
            style = "border-indigo-500 bg-indigo-50 text-indigo-900";
          }

          return (
            <button
              key={index}
              type="button"
              onClick={() => onSelect && onSelect(index)}
              className={`w-full rounded-lg border px-4 py-2 text-left text-sm ${style}`}
            >
              {option}
            </button>
          );
        })}
      </div>

      {showAnswer && (
        <p className="mt-3 text-sm font-medium text-green-700">
          Correct answer: {question.options[question.correctIndex]}
        </p>
      )}
    </div>
  );
}
