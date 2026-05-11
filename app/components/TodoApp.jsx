"use client";

import { useEffect, useMemo, useState } from "react";
import TodoItem from "./TodoItem";
import { loadTodos, newId, saveTodos } from "./todoStorage";
import { fetchTodos } from "./todoApi";


const FILTERS = {
  ALL: "all",
  ACTIVE: "active",
  COMPLETED: "completed",
};

export default function TodoApp() {
  const [todos, setTodos] = useState(() => loadTodos());

  const [text, setText] = useState("");
  const [filter, setFilter] = useState(FILTERS.ALL);

  useEffect(() => {
    // 1) Start with local cache (fast)
    // Load from localStorage synchronously on mount by using a lazy initializer,
    // so this effect only needs to handle the API fetch.


    // 2) Then connect to dummyjson (authoritative seed)
    let cancelled = false;

    (async () => {
      try {
        const data = await fetchTodos();
        if (cancelled) return;
        setTodos(data.todos);
      } catch {
        // If API fails, keep local cached todos.
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);


  useEffect(() => {
    saveTodos(todos);
  }, [todos]);

  const counts = useMemo(() => {
    const completedCount = todos.filter((t) => t.completed).length;
    const activeCount = todos.length - completedCount;
    return { activeCount, completedCount };
  }, [todos]);

  const visibleTodos = useMemo(() => {
    if (filter === FILTERS.ACTIVE) return todos.filter((t) => !t.completed);
    if (filter === FILTERS.COMPLETED) return todos.filter((t) => t.completed);
    return todos;
  }, [todos, filter]);

  function addTodo(e) {
    e?.preventDefault?.();
    const trimmed = text.trim();
    if (!trimmed) return;

    const todo = {
      id: newId(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
    };

    setTodos((prev) => [todo, ...prev]);
    setText("");
  }

  function toggleTodo(id) {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)));
  }

  function deleteTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  function clearCompleted() {
    setTodos((prev) => prev.filter((t) => !t.completed));
  }

  return (
    <div className="flex flex-col flex-1 items-center bg-zinc-50 p-6 dark:bg-black">
      <div className="w-full max-w-3xl">
        <header className="mb-5">
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">Todo App</h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Add, toggle, filter, and delete todos. State persists in your browser.
          </p>
        </header>

        <form onSubmit={addTodo} className="mb-4 flex gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="What needs to be done?"
            className="h-11 flex-1 rounded-xl border border-zinc-200 bg-white px-4 text-sm text-zinc-900 outline-none placeholder:text-zinc-400 focus:border-zinc-400 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-100"
            aria-label="New todo"
          />
          <button
            type="submit"
            className="h-11 shrink-0 rounded-xl bg-zinc-900 px-4 text-sm font-medium text-white hover:bg-black dark:bg-zinc-100 dark:text-black"
          >
            Add
          </button>
        </form>

        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <FilterButton
              active={filter === FILTERS.ALL}
              onClick={() => setFilter(FILTERS.ALL)}
              label={`All (${todos.length})`}
            />
            <FilterButton
              active={filter === FILTERS.ACTIVE}
              onClick={() => setFilter(FILTERS.ACTIVE)}
              label={`Active (${counts.activeCount})`}
            />
            <FilterButton
              active={filter === FILTERS.COMPLETED}
              onClick={() => setFilter(FILTERS.COMPLETED)}
              label={`Completed (${counts.completedCount})`}
            />
          </div>

          <button
            type="button"
            onClick={clearCompleted}
            disabled={counts.completedCount === 0}
            className={
              "rounded-xl border px-3 py-2 text-sm font-medium transition " +
              (counts.completedCount === 0
                ? "cursor-not-allowed border-zinc-200 bg-zinc-100 text-zinc-400 dark:border-zinc-800 dark:bg-zinc-900/60 dark:text-zinc-500"
                : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-200 dark:hover:bg-zinc-900")
            }
          >
            Clear completed
          </button>
        </div>

        <section className="rounded-2xl border border-zinc-200 bg-white/60 p-4 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/30">
          {visibleTodos.length === 0 ? (
            <div className="py-10 text-center">
              <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">No todos</div>
              <div className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                {filter === FILTERS.ACTIVE
                  ? "You're all caught up."
                  : filter === FILTERS.COMPLETED
                    ? "Nothing completed yet."
                    : "Add a todo to get started."}
              </div>
            </div>
          ) : (
            <ul className="flex flex-col gap-2">
              {visibleTodos.map((todo) => (
                <TodoItem key={todo.id} todo={todo} onToggle={toggleTodo} onDelete={deleteTodo} />
              ))}
            </ul>
          )}
        </section>

        <footer className="mt-4 text-center text-xs text-zinc-500 dark:text-zinc-500">
          Built with Next.js App Router + localStorage.
        </footer>
      </div>
    </div>
  );
}

function FilterButton({ active, onClick, label }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={
        "rounded-xl border px-3 py-2 text-sm font-medium transition " +
        (active
          ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-black"
          : "border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-950/40 dark:text-zinc-200 dark:hover:bg-zinc-900")
      }
      aria-pressed={active}
    >
      {label}
    </button>
  );
}

