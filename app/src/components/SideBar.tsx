"use client";
import Link from "next/link";
import React from "react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose }) => {
  return (
    <>
      {/* Fondo oscuro borroso */}
      <div
        className={`fixed inset-0 bg-black/40 backdrop-blur-sm transition-opacity duration-300 z-50 ${
          open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
      ></div>

      {/* Panel lateral */}
      <div
        className={`fixed top-0 left-0 h-full w-72 bg-white shadow-xl z-50 p-6 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Header del menú */}
        <div className="flex items-center justify-between mb-10">
          <h2 className="text-2xl font-bold text-[#165106]">Menú</h2>

          {/* Botón cerrar */}
          <button
            onClick={onClose}
            className="text-[#165106] text-3xl font-bold hover:text-black"
          >
            &times;
          </button>
        </div>

        {/* Links del menú */}
    <nav className="flex flex-col gap-5 text-lg font-semibold">

  {/* Home que navega al homepage y cierra el sidebar */}
  <Link href="/" onClick={onClose} className="text-[#165106] hover:text-[#0f3b04]">
    Home
  </Link>

  <button className="text-[#165106] hover:text-[#0f3b04] text-left">
    Recetas
  </button>

  <button className="text-[#165106] hover:text-[#0f3b04] text-left">
    Mi Perfil
  </button>

  <button className="text-[#165106] hover:text-[#0f3b04] text-left">
    Favoritos
  </button>

  <button className="text-[#165106] hover:text-[#0f3b04] text-left">
    Ajustes
  </button>
</nav>


        {/* Botón logout */}
        <div className="mt-10">
          <button className="w-full bg-[#7FB23A] text-white py-2 rounded-lg font-bold hover:bg-[#6aa12d]">
            Cerrar sesión
          </button>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
