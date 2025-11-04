import { apiFetch } from "./authService";

const BASE_URL = "http://localhost:8080/api/reports";

export async function getReports() {
  const res = await apiFetch(BASE_URL);
  if (!res.ok) throw new Error("Erro ao buscar relatórios");
  return res.json();
}
