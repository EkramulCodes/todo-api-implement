const STORAGE_KEY = "nextjs-todos:v1";

/** @typedef {{id:string,text:string,completed:boolean,createdAt:number}} Todo */

export function loadTodos() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    // basic validation
    return parsed
      .filter((t) => t && typeof t === "object")
      .map((t) => ({
        id: String(t.id),
        text: String(t.text ?? ""),
        completed: Boolean(t.completed),
        createdAt: Number(t.createdAt ?? Date.now()),
      }));
  } catch {
    return [];
  }
}

export function saveTodos(todos) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // ignore quota/security errors
  }
}

export function newId() {
  if (typeof crypto !== "undefined" && crypto.randomUUID) return crypto.randomUUID();
  return `todo_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

