import React, { useState, useEffect, useContext } from "react";
import {
getProjects,
createProject,
updateProject,
deleteProject,
} from "../services/projectsService";
import { AuthContext } from "../context/AuthContext";

export default function Projects() {
const { user } = useContext(AuthContext);
const isAdmin = user?.role === "ROLE_ADMIN";

const [projects, setProjects] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);
const [form, setForm] = useState({
id: null,
project_code: "",
name: "",
client: "",
system_type: "",
environment: "",
plan: "",
sub_plan: "",
status: "",
start_date: "",
end_date: "",
});
const [showForm, setShowForm] = useState(false);
const [showConfirm, setShowConfirm] = useState(false);
const [deleteId, setDeleteId] = useState(null);

async function loadProjects() {
try {
setLoading(true);
const data = await getProjects();
setProjects(data);
} catch (err) {
setError(err.message);
} finally {
setLoading(false);
}
}

useEffect(() => {
loadProjects();
}, []);

const handleSubmit = async (e) => {
e.preventDefault();
try {
if (form.id) await updateProject(form.id, form);
else await createProject(form);
setForm({
id: null,
project_code: "",
name: "",
client: "",
system_type: "",
environment: "",
plan: "",
sub_plan: "",
status: "",
start_date: "",
end_date: "",
});
setShowForm(false);
loadProjects();
} catch (err) {
alert(err.message);
}
};

const handleEdit = (project) => {
setForm(project);
setShowForm(true);
};

const handleDelete = (id) => {
setDeleteId(id);
setShowConfirm(true);
};

const confirmDelete = async () => {
try {
await deleteProject(deleteId);
setProjects((prev) => prev.filter((p) => p.id !== deleteId));
} catch (err) {
alert(err.message);
} finally {
setShowConfirm(false);
}
};

if (loading)
return <p className="text-center text-[#00ffff]">Carregando projetos...</p>;
if (error)
return ( <p className="text-center text-red-400">
Erro ao carregar projetos: {error} </p>
);

return ( <div>
{/* Header */} <div className="flex justify-between items-center mb-6"> <h2 className="text-3xl font-bold">Projetos</h2>
{isAdmin && (
<button
onClick={() => setShowForm(true)}
className="bg-[#00c6ff] hover:bg-[#00ffff] text-[#0a192f] font-semibold px-4 py-2 rounded-md"
>
Novo Projeto </button>
)} </div>

```
  {/* Tabela */}
  <div className="overflow-x-auto">
    <table className="min-w-full bg-[#112240] rounded-xl overflow-hidden">
      <thead className="bg-[#1b2d4b]">
        <tr>
          <th className="px-4 py-3 text-left">Código</th>
          <th className="px-4 py-3 text-left">Nome</th>
          <th className="px-4 py-3 text-left">Cliente</th>
          <th className="px-4 py-3 text-left">Tipo</th>
          <th className="px-4 py-3 text-left">Ambiente</th>
          <th className="px-4 py-3 text-left">Plano</th>
          <th className="px-4 py-3 text-left">Subplano</th>
          <th className="px-4 py-3 text-left">Status</th>
          <th className="px-4 py-3 text-left">Início</th>
          <th className="px-4 py-3 text-left">Fim</th>
          {isAdmin && <th className="px-4 py-3"></th>}
        </tr>
      </thead>
      <tbody>
        {projects.map((p) => (
          <tr
            key={p.id}
            className="border-b border-[#1a2c45] hover:bg-[#00c6ff11]"
          >
            <td className="px-4 py-3">{p.project_code}</td>
            <td className="px-4 py-3">{p.name}</td>
            <td className="px-4 py-3">{p.client}</td>
            <td className="px-4 py-3">{p.system_type}</td>
            <td className="px-4 py-3">{p.environment}</td>
            <td className="px-4 py-3">{p.plan}</td>
            <td className="px-4 py-3">{p.sub_plan}</td>
            <td className="px-4 py-3">{p.status}</td>
            <td className="px-4 py-3">
              {p.start_date ? new Date(p.start_date).toLocaleDateString() : "-"}
            </td>
            <td className="px-4 py-3">
              {p.end_date ? new Date(p.end_date).toLocaleDateString() : "-"}
            </td>
            {isAdmin && (
              <td className="px-4 py-3 text-right space-x-2">
                <button
                  onClick={() => handleEdit(p)}
                  className="text-[#00ffff] hover:underline"
                >
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  className="text-red-400 hover:underline"
                >
                  Excluir
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  </div>

  {/* Modal de Formulário */}
  {isAdmin && showForm && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#112240] p-6 rounded-lg w-full max-w-lg">
        <h3 className="text-xl font-bold mb-4">
          {form.id ? "Editar Projeto" : "Novo Projeto"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            "project_code",
            "name",
            "client",
            "system_type",
            "environment",
            "plan",
            "sub_plan",
            "status",
            "start_date",
            "end_date",
          ].map((field) => (
            <div key={field}>
              <label className="block mb-1 capitalize text-sm font-semibold">
                {field.replace("_", " ")}
              </label>
              <input
                type={
                  field.includes("date") ? "date" : "text"
                }
                value={form[field] || ""}
                onChange={(e) =>
                  setForm({ ...form, [field]: e.target.value })
                }
                required={!["sub_plan"].includes(field)}
                className="w-full px-3 py-2 rounded-md bg-[#0a192f] text-[#e6f1ff] border border-[#1a2c45] focus:outline-none focus:ring-2 focus:ring-[#00ffff]"
              />
            </div>
          ))}

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="px-4 py-2 rounded-md bg-gray-600 hover:bg-gray-700 text-white"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-[#00c6ff] text-[#0a192f] font-semibold hover:bg-[#00ffff]"
            >
              Salvar
            </button>
          </div>
        </form>
      </div>
    </div>
  )}

  {/* Modal de Confirmação */}
  {isAdmin && showConfirm && (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#112240] p-6 rounded-lg w-full max-w-sm text-center">
        <h3 className="text-xl font-bold mb-4">Excluir projeto?</h3>
        <p className="text-[#e6f1ff] mb-6">
          Esta ação não pode ser desfeita.
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={() => setShowConfirm(false)}
            className="px-4 py-2 bg-gray-600 hover:bg-gray-700 rounded-md text-white"
          >
            Cancelar
          </button>
          <button
            onClick={confirmDelete}
            className="px-4 py-2 bg-red-500 hover:bg-red-600 rounded-md text-white"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  )}
</div>

);
}
