const API_URL = "http://localhost:8080/api/auth";

export async function login({ email, password }) {
  const response = await fetch(`${API_URL}/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error("Credenciais inválidas");
  }

  const result = await response.json();
  const data = result.data || result;

  if (!data?.token) throw new Error("Token não recebido do servidor");

  // Armazena o token e demais dados
  localStorage.setItem("user", JSON.stringify(data));
  return data;
}

export function logout() {
  localStorage.removeItem("user");
}

export function getCurrentUser() {
  const user = localStorage.getItem("user");
  return user ? JSON.parse(user) : null;
}

// --- NOVA FUNÇÃO ---
// Requisições autenticadas automaticamente com Bearer Token
export async function apiFetch(url, options = {}) {
  const user = getCurrentUser();
  const token = user?.token;

  const headers = {
    ...(options.headers || {}),
    "Content-Type": "application/json",
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(url, { ...options, headers });

  if (response.status === 401) {
    throw new Error("Token inválido ou expirado. Faça login novamente.");
  }

  return response;
}
