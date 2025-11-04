import React from "react";
import { XMarkIcon } from "@heroicons/react/24/outline";

export default function ConfirmDialog({
  isOpen,
  title = "Confirmar ação",
  message = "Tem certeza que deseja continuar?",
  confirmLabel = "Confirmar",
  cancelLabel = "Cancelar",
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#0a192f]/80 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="bg-[#112240] rounded-xl p-6 w-[400px] shadow-xl relative text-center">
        <button
          onClick={onCancel}
          className="absolute top-3 right-3 text-[#00c6ff] hover:text-[#00ffff]"
          aria-label="Fechar"
        >
          <XMarkIcon className="h-5 w-5" />
        </button>

        <h3 className="text-lg font-semibold text-[#e6f1ff] mb-4">{title}</h3>
        <p className="text-gray-300 mb-6">{message}</p>

        <div className="flex justify-center gap-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-500 transition"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-red-500 text-white rounded-md hover:bg-red-600 transition"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
