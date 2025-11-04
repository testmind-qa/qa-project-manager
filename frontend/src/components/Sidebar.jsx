import React from "react";

export default function Sidebar({ collapsed, onClose }) {
  /* collapsed = true -> sidebar escondida / narrow
     Em mobile, será exibido como drawer quando collapsed=false */
  return (
    <>
      {/* Overlay para mobile quando menu aberto */}
      <div
        className={`fixed inset-0 z-30 bg-black/50 transition-opacity md:hidden ${
          collapsed ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
        onClick={onClose}
        aria-hidden={collapsed}
      />

      <aside
        className={`
          fixed top-14 left-0 bottom-0 z-40 transform transition-transform
          bg-[var(--color-surface)] border-r border-[var(--color-secondary)]
          p-4
          ${collapsed ? "-translate-x-full md:translate-x-0 md:w-60" : "translate-x-0 w-60"}
          md:static md:translate-x-0
        `}
      >
        <nav className="flex flex-col gap-3 mt-2">
          <a href="#" className="px-2 py-2 rounded hover:bg-[rgba(0,198,255,0.04)] hover:text-[var(--color-primary)]">
            Dashboard
          </a>
          <a href="#" className="px-2 py-2 rounded hover:bg-[rgba(0,198,255,0.04)] hover:text-[var(--color-primary)]">
            Clientes
          </a>
          <a href="#" className="px-2 py-2 rounded hover:bg-[rgba(0,198,255,0.04)] hover:text-[var(--color-primary)]">
            Projetos
          </a>
          <a href="#" className="px-2 py-2 rounded hover:bg-[rgba(0,198,255,0.04)] hover:text-[var(--color-primary)]">
            Usuários
          </a>
        </nav>

        <div className="mt-auto pt-6 text-sm text-gray-400 border-t border-[var(--color-secondary)]/10">
          © 2025 TestMind
        </div>
      </aside>
    </>
  );
}
