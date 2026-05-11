const API_BASE_URL = "https://dummyjson.com";

/**
 * @typedef {{id:string|number, text?:string, todo?:string, completed?:boolean, createdAt?:number}} ApiTodo
 */

/**
 * Fetch todos from dummyjson.
 * @returns {Promise<{todos: Array<{id:number|string, text:string, completed:boolean, createdAt:number}>}>}
 */
export async function fetchTodos() {
  const res = await fetch(`${API_BASE_URL}/todos`, {
    method: "GET",
    headers: {
      "Accept": "application/json",
    },
    // dummyjson is public; no auth.
    cache: "no-store",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Failed to fetch todos: ${res.status} ${text}`.trim());
  }

  const data = await res.json();
  const apiTodos = Array.isArray(data?.todos) ? data.todos : [];

  const todos = apiTodos.map((t) => {
    const id = t?.id ?? "";
    const text = (t?.todo ?? t?.text ?? "").toString();
    const completed = Boolean(t?.completed);
    const createdAt =
      typeof t?.createdAt === "number" ? t.createdAt : Date.now();

    return {
      id: id !== undefined && id !== null ? String(id) : "",
      text,
      completed,
      createdAt,
    };
  });

  return { todos };
}

