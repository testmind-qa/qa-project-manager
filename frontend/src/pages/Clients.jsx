import React, { useState, useEffect, useContext } from "react";
import {
  getClients,
  createClient,
  updateClient,
  deleteClient,
} from "../services/clientsService";
import { AuthContext } from "../context/AuthContext";

export default function Clients() {
  const { user } = useContext(AuthContext);
  const isAdmin = user?.role === "ROLE_ADMIN";

  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [form, setForm] = useState({
    id: null,
    name: "",
    company: "",
    email: "",
    phone: "",
  });
  const [showForm, setShowForm] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  async function loadClients() {
    try {
      setLoading(true);
      const data = await getClients(user.token);
      setClients(data);

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadClients();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (form.id) await updateClient(form.id, form);
      else await createClient(form);
      setForm({ id: null, name: "", company: "", email: "", phone: "" });
      setShowForm(false);
      loadClients();
    } catch (err) {
      alert(err.message);
    }
  };

  const handleEdit = (client) => {
    setForm(client);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setShowConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await deleteClient(deleteId);
      setClients((prev) => prev.filter((c) => c.id !== deleteId));
    } catch (err) {
      alert(err.message);
    } finally {
      setShowConfirm(false);
    }
  };

  if (loading)
    return <p className="text-center text-[#00ffff]">Carregando clientes...</p>;
  if (error)
    return (
      <p className="text-center text-red-400">
        Erro ao carregar clientes: {error}
      </p>
    );

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Clientes</h2>
        {isAdmin && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-[#00c6ff] hover:bg-[#00ffff] text-[#0a192f] font-semibold px-4 py-2 rounded-md"
          >
            Novo Cliente
          </button>
        )}
      </div>

      {/* Tabela */}
      <div className="overflow-x-auto">
        <table className="min-w-full bg-[#112240] rounded-xl overflow-hidden">
          <thead className="bg-[#1b2d4b]">
            <tr>
              <th className="px-4 py-3 text-left">Nome</th>
              <th className="px-4 py-3 text-left">Empresa</th>
              <th className="px-4 py-3 text-left">Email</th>
              <th className="px-4 py-3 text-left">Telefone</th>
              {isAdmin && <th className="px-4 py-3"></th>}
            </tr>
          </thead>
          <tbody>
            {clients.map((c) => (
              <tr
                key={c.id}
                className="border-b border-[#1a2c45] hover:bg-[#00c6ff11]"
              >
                <td className="px-4 py-3">{c.name}</td>
                <td className="px-4 py-3">{c.company}</td>
                <td className="px-4 py-3">{c.email}</td>
                <td className="px-4 py-3">{c.phone}</td>
                {isAdmin && (
                  <td className="px-4 py-3 text-right space-x-2">
                    <button
                      onClick={() => handleEdit(c)}
                      className="text-[#00ffff] hover:underline"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(c.id)}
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

      {/* Modal de Formulário (admins apenas) */}
      {isAdmin && showForm && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
          <div className="bg-[#112240] p-6 rounded-lg w-full max-w-md">
            <h3 className="text-xl font-bold mb-4">
              {form.id ? "Editar Cliente" : "Novo Cliente"}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              {["name", "company", "email", "phone"].map((field) => (
                <div key={field}>
                  <label className="block mb-1 capitalize text-sm font-semibold">
                    {field}
                  </label>
                  <input
                    type="text"
                    value={form[field]}
                    onChange={(e) =>
                      setForm({ ...form, [field]: e.target.value })
                    }
                    required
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
            <h3 className="text-xl font-bold mb-4">Excluir cliente?</h3>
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
