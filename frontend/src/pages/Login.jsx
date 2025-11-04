import React, { useState, useContext } from "react";
import { login } from "../services/authService";
import { AuthContext } from "../context/AuthContext";

export default function Login() {
  const { setUser } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const user = await login({ email, password });
      setUser(user);
      window.location.reload(); // força remontagem do contexto
    } catch (err) {
      setError(err.message || "Erro ao autenticar");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a192f] text-[#e6f1ff]">
      <div className="bg-[#112240] p-8 rounded-xl w-full max-w-md shadow-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-[#00ffff]">
          Login
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 text-sm font-semibold">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-md bg-[#0a192f] border border-[#1a2c45] focus:outline-none focus:ring-2 focus:ring-[#00ffff]"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-semibold">Senha</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-3 py-2 rounded-md bg-[#0a192f] border border-[#1a2c45] focus:outline-none focus:ring-2 focus:ring-[#00ffff]"
            />
          </div>

          {error && <p className="text-red-400 text-center">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#00c6ff] hover:bg-[#00ffff] text-[#0a192f] font-bold py-2 rounded-md transition"
          >
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>
      </div>
    </div>
  );
}
