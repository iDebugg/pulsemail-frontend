export const API = "https://pulsemail-server.onrender.com/api";

const TOKEN_KEY = "pulsemail_token";

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

/**
 * Small fetch wrapper. Sends JSON, attaches the bearer token unless auth is false,
 * and throws an Error carrying the server's `error` message when the request fails.
 */
export async function api(path, { method = "GET", body, auth = true, fallbackError = "Request failed" } = {}) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  if (auth) headers.Authorization = `Bearer ${getToken()}`;

  const res = await fetch(`${API}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || fallbackError);
  return data;
}
