import Navbar from "../src/components/Navbar";
import { ReactNode } from "react";

export default function RecipeLayout({ children }: { children: ReactNode }) {
  return (
    <div className="bg-[#e5e7eb] min-h-screen">
      <Navbar />
      <main className="max-w-6xl mx-auto mt-8 px-4">
        {children}
      </main>
    </div>
  );
}
