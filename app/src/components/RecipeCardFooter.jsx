"use client";
import Image from "next/image";
import { useState } from "react";

export default function RecipeCard({ title, img, likes = 0, comments = 0 }) {
  const [hover, setHover] = useState(false);

  return (
    <div
      className={`relative rounded-xl overflow-hidden shadow-md cursor-pointer border-2 transition-all
          ${hover ? "border-green-600" : "border-transparent"}
      `}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
    >
      {/* Imagen */}
      <Image
        src={img}
        alt={title}
        width={400}
        height={300}
        className="object-cover w-full h-56"
      />

      {/* FOOTER / OVERLAY */}
      <div className="absolute bottom-0 left-0 w-full bg-black/40 backdrop-blur-sm text-white px-4 py-3 flex flex-col">

        {/* Título */}
        <span className="font-bold text-lg drop-shadow">{title}</span>

        {/* Likes y comentarios */}
        <div className="flex items-center justify-end gap-6 mt-1 text-sm">

          {/* Comentarios */}
          <div className="flex items-center gap-1">
            <Image
              src="/icons/comment.png"
              width={22}
              height={22}
              alt="comments"
            />
            <span>{comments > 0 ? comments : "-"}</span>
          </div>

          {/* Likes */}
          <div className="flex items-center gap-1">
            <Image
              src="/icons/heart.png"
              width={22}
              height={22}
              alt="likes"
            />
            <span>{likes > 0 ? likes : "-"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
