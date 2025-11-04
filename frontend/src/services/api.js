export const API_BASE_URL = "http://localhost:8080/api";

export async function apiFetch(endpoint, options = {}) {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
    throw new Error("Sessão expirada");
  }

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Erro na API");
  }

  if (response.status === 204) return null;
  return response.json();
}
