import { apiFetch } from "./authService";

const BASE_URL = "http://localhost:8080/api/projects";

export async function getProjects(token) {
  const response = await fetch("http://localhost:8080/api/projects", {
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) throw new Error("Erro ao buscar projetos");

  const result = await response.json();
  return result.data || []; // ✅ retorna o array de projetos direto
}

export async function createProject(project) {
  const res = await apiFetch(BASE_URL, {
    method: "POST",
    body: JSON.stringify(project),
  });
  if (!res.ok) throw new Error("Erro ao criar projeto");
  return res.json();
}

export async function updateProject(id, project) {
  const res = await apiFetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    body: JSON.stringify(project),
  });
  if (!res.ok) throw new Error("Erro ao atualizar projeto");
  return res.json();
}

export async function deleteProject(id) {
  const res = await apiFetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  if (!res.ok) throw new Error("Erro ao excluir projeto");
  return res.json();
}
