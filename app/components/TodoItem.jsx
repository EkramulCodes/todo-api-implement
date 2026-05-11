"use client";

export default function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <li className="flex items-start gap-3 rounded-xl border border-zinc-200 bg-white/70 px-3 py-2 dark:border-zinc-800 dark:bg-zinc-950/40">
      <button
        type="button"
        onClick={() => onToggle(todo.id)}
        className={
          "mt-0.5 h-5 w-5 shrink-0 rounded border border-zinc-300 bg-white dark:border-zinc-700 " +
          (todo.completed
            ? "bg-zinc-900 dark:bg-zinc-100"
            : "hover:bg-zinc-100 dark:hover:bg-zinc-900")
        }
        aria-label={todo.completed ? "Mark as not completed" : "Mark as completed"}
      >
        <span className="sr-only">Toggle</span>
        {todo.completed ? (
          <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 p-0.5 text-white dark:text-black">
            <path
              fillRule="evenodd"
              d="M16.704 5.29a1 1 0 01.006 1.414l-7.36 7.5a1 1 0 01-1.448-.03L3.295 10.9a1 1 0 011.4-1.43l3.19 3.12 6.66-6.79a1 1 0 011.414-.006z"
              clipRule="evenodd"
            />
          </svg>
        ) : null}
      </button>

      <div className="min-w-0 flex-1">
        <div
          className={
            "break-words text-sm leading-5 " +
            (todo.completed ? "text-zinc-400 line-through" : "text-zinc-900 dark:text-zinc-100")
          }
        >
          {todo.text}
        </div>
      </div>

      <button
        type="button"
        onClick={() => onDelete(todo.id)}
        className="rounded-lg px-2 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-900 dark:hover:text-white"
        aria-label="Delete todo"
      >
        Delete
      </button>
    </li>
  );
}

