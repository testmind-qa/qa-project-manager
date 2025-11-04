import React, { useState, useContext } from "react";
import Dashboard from "./pages/Dashboard";
import Clientes from "./pages/Clients";
import Projects from "./pages/Projects";
import Reports from "./pages/Reports";
import Login from "./pages/Login";
import { AuthContext } from "./context/AuthContext";

import {
  HomeIcon,
  UsersIcon,
  FolderIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  Bars3Icon,
  UserCircleIcon,
  ArrowRightOnRectangleIcon,
} from "@heroicons/react/24/outline";

export default function App() {
  // ← aqui estava faltando o `logout`
  const { user, logout } = useContext(AuthContext);

  const [activeMenu, setActiveMenu] = useState("Dashboard");
  const [isOpen, setIsOpen] = useState(true);

  // se não estiver logado, mostra a tela de login
  if (!user) {
    return <Login />;
  }

  // menus permitidos conforme role do usuário
  const allowedMenus = [
  { name: "Dashboard", icon: HomeIcon },
  { name: "Clientes", icon: UsersIcon },
  { name: "Projetos", icon: FolderIcon },
  { name: "Relatórios", icon: ChartBarIcon },
];


  const contractColors = {
    Pacote: "bg-green-500",
    Projeto: "bg-yellow-400",
    "Por Hora": "bg-fuchsia-500",
  };

  function getColorClass(type) {
    if (!type) return "bg-transparent";
    const key = Object.keys(contractColors).find(
      (k) => k.toLowerCase() === String(type).trim().toLowerCase()
    );
    return key ? contractColors[key] : "bg-transparent";
  }

  return (
    <div className="flex h-screen bg-[#0a192f] text-[#e6f1ff]">
      {/* Sidebar */}
      <div
        className={`${isOpen ? "w-64" : "w-20"
          } bg-[#112240] duration-300 flex flex-col justify-between shadow-lg relative`}
      >
        {/* Top Section */}
        <div>
          <div className="flex items-center justify-between p-4">
            <h1
              className={`text-2xl font-bold text-[#00ffff] ${!isOpen ? "hidden" : ""
                }`}
            >
              GestorPro
            </h1>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[#00ffff] hover:text-[#00c6ff] transition"
              aria-label="Toggle menu"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>

          {/* Menu */}
          <nav className="mt-6 flex flex-col gap-2 px-2">
            {allowedMenus.map((menu) => {
              const Icon = menu.icon;
              return (
                <div key={menu.name} className="relative group">
                  <button
                    onClick={() => setActiveMenu(menu.name)}
                    className={`flex items-center gap-4 px-4 py-3 w-full text-left rounded-md transition ${activeMenu === menu.name
                      ? "bg-[#00c6ff22] text-[#00ffff]"
                      : "hover:bg-[#00c6ff11]"
                      }`}
                  >
                    <Icon className="h-6 w-6 text-[#00ffff]" />
                    {isOpen && <span className="font-medium">{menu.name}</span>}
                  </button>

                  {!isOpen && (
                    <span className="absolute left-full top-1/2 -translate-y-1/2 ml-3 opacity-0 group-hover:opacity-100 transition-all bg-[#00c6ff] text-[#0a192f] px-2 py-1 rounded-md text-sm font-medium whitespace-nowrap">
                      {menu.name}
                    </span>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Footer (usuário) */}
        <div className="relative group p-4 border-t border-[#1a2c45] flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <UserCircleIcon className="h-8 w-8 text-[#00c6ff]" />
            {isOpen ? (
              <div>
                <p className="font-semibold leading-tight">{user?.name || "Usuário"}</p>
                <p className="text-xs text-[#00c6ff]">© 2025 TestMind</p>
              </div>
            ) : (
              <span className="absolute left-full top-1/2 -translate-y-1/2 ml-3 opacity-0 group-hover:opacity-100 transition-all bg-[#00c6ff] text-[#0a192f] px-2 py-1 rounded-md text-sm font-medium whitespace-nowrap">
                {user?.name || "Usuário"} — © 2025 TestMind
              </span>
            )}
          </div>

          {/* Botão de Logout */}
          <button
            onClick={logout}
            className="flex items-center gap-2 mt-3 px-3 py-2 rounded-md text-sm font-semibold bg-[#1a2c45] hover:bg-[#00c6ff22] text-[#00ffff] transition"
          >
            <ArrowRightOnRectangleIcon className="h-5 w-5 text-[#00ffff]" />
            {isOpen && <span>Sair</span>}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        {activeMenu === "Dashboard" && (
          <>
            <h2 className="text-3xl font-bold mb-6">Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <div className="bg-[#112240] p-6 rounded-xl shadow-md">
                <h3 className="font-semibold text-lg mb-2">Projetos Ativos</h3>
                <p className="text-4xl font-bold text-[#00ffff]">12</p>
              </div>
              <div className="bg-[#112240] p-6 rounded-xl shadow-md">
                <h3 className="font-semibold text-lg mb-2">Pendências</h3>
                <p className="text-4xl font-bold text-yellow-400">8</p>
              </div>
              <div className="bg-[#112240] p-6 rounded-xl shadow-md">
                <h3 className="font-semibold text-lg mb-2">Erros</h3>
                <p className="text-4xl font-bold text-red-400">3</p>
              </div>
            </div>

            <div className="bg-[#112240] p-6 rounded-xl shadow-md">
              <Dashboard projects={[]} getColorClass={getColorClass} monthLabel="Outubro 2025" />
            </div>
          </>
        )}

        {activeMenu === "Clientes" && (
          <>
            <h2 className="text-3xl font-bold mb-6">Clientes</h2>
            <Clientes />
          </>
        )}
        {activeMenu === "Projetos" && (
          <>
            <h2 className="text-3xl font-bold mb-6">Projetos</h2>
            <Projects />
          </>
        )}
        {activeMenu === "Relatórios" && (
          <>
            <h2 className="text-3xl font-bold mb-6">Relatórios</h2>
            <Reports />
          </>
        )}
      </main>
    </div>
  );
}
