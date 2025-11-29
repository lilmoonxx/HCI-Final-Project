"use client";

import { useState } from "react";
import Link from "next/link";
import Sidebar from "./SideBar";
import AddRecipeModal from "../components/AddRecipeModal";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <>
      <header className="w-full bg-[#7FB23A] px-10 py-4 shadow-md relative z-40">
        <div className="max-w-6xl mx-auto flex items-center justify-between">

          {/* Botón menú */}
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-white text-3xl"
          >
            &#9776;
          </button>

          {/* Título que redirige al home */}
          <Link href="/">
            <h1 className="text-2xl font-extrabold text-[#165106] cursor-pointer">
              MyRecitips
            </h1>
          </Link>

          <div className="flex-1 flex justify-center">
            <input
              type="text"
              placeholder="Search..."
              className="w-2/4 min-w-[260px] max-w-xl py-2 px-4 rounded-md border shadow-sm bg-white text-black"
            />
          </div>

          {/* Botón agregar receta */}
          <button
            onClick={() => setOpen(true)}
            className="border-[#165106] border-4 text-[#165106] px-8 py-2 rounded-lg font-semibold hover:bg-[#0f3b04] hover:text-white"
          >
            Add Recipe
          </button>
        </div>
      </header>

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Modal agregar receta */}
      {open && <AddRecipeModal onClose={() => setOpen(false)} />}
    </>
  );
}
