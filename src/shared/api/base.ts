export const API_URL = import.meta.env.VITE_API_URL

export async function get<T>(
  url: string,
  { signal }: { signal?: AbortSignal } = {},
) {
  const response = await fetch(API_URL + url, { signal })
  if (response.ok === false)
    throw new Error(`Ошибка запроса: ${response.status}`)
  return response.json() as Promise<T>
}

export async function send<T = unknown>(
  method: "POST" | "PATCH" | "DELETE",
  url: string,
  body?: unknown,
) {
  const response = await fetch(API_URL + url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined,
  })
  if (!response.ok) throw new Error(`Ошибка запроса: ${response.status}`)
  return response.json() as Promise<T>
}
