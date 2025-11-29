"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface RecipeCardProps {
  id: string;       // <-- 🔥 1. Agregamos el ID
  title: string;
  img: string;
  likes?: number;
  comments?: number;
}

export default function RecipeCard({
  id,
  title,
  img,
  likes = 0,
  comments = 0,
}: RecipeCardProps) {
  const [hover, setHover] = useState(false);

  return (
   <Link href={`/recipes/${id}`}>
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

        {/* Footer estilo MyRecitips */}
        <div
          className="absolute bottom-0 left-0 w-full px-4 py-3 
            bg-gradient-to-t from-black/80 via-black/40 to-transparent
            text-white font-bold flex items-center justify-between"
        >
          {/* Título */}
          <span className="font-bold text-lg">{title}</span>

          {/* Stats */}
          <div className="flex items-center gap-6 text-sm">
            {/* Likes */}
            <div className="flex items-center gap-1">
              <Image src="/icons/heart.png" width={20} height={20} alt="likes" />
              <span>{likes > 0 ? likes : "-"}</span>
            </div>

            {/* Comentarios */}
            <div className="flex items-center gap-1">
              <Image src="/icons/comment.svg" width={20} height={20} alt="comments" />
              <span>{comments > 0 ? comments : "-"}</span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
