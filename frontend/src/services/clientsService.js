import { apiFetch } from "./authService";

const BASE_URL = "http://localhost:8080/api/clients";

export async function getClients(token) {
  const response = await fetch("http://localhost:8080/api/clients", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Erro ao buscar clientes");

  const result = await response.json();
  return result.data || []; // ✅ retorna o array de clientes direto
}

export async function createClient(client) {
  const response = await apiFetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify(client),
  });
  if (!response.ok) throw new Error("Erro ao criar cliente");
  return response.json();
}

export async function updateClient(id, client) {
  const response = await apiFetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(client),
  });
  if (!response.ok) throw new Error("Erro ao atualizar cliente");
  return response.json();
}

export async function deleteClient(id) {
  const response = await apiFetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!response.ok) throw new Error("Erro ao excluir cliente");
  return response.json();
}
