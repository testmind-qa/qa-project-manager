import React from "react";

export default function Navbar({ onToggleSidebar }) {
  return (
    <nav className="w-full h-14 bg-[var(--color-surface)] flex items-center justify-between px-4 border-b border-[var(--color-secondary)]">
      <div className="flex items-center gap-3">
        {/* Botão para togglar sidebar */}
        <button
          onClick={onToggleSidebar}
          aria-label="Toggle sidebar"
          className="p-2 rounded-md hover:bg-[rgba(0,198,255,0.06)] transition"
        >
          {/* ícone simples (hamburger) */}
          <svg className="w-6 h-6 text-[var(--color-primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <h1 className="text-[var(--color-primary)] font-semibold text-lg select-none">GestorPro</h1>
      </div>

      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-300">Lucas</div>
        <img
          src="https://i.pravatar.cc/40"
          alt="user"
          className="w-9 h-9 rounded-full border border-[var(--color-secondary)]"
        />
      </div>
    </nav>
  );
}
