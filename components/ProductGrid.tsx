import { Product } from "@/types/Product";
import Image from "next/image";
import React from "react";

export const ProductGrid: React.FC<{ products: Product[] }> = ({ products }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6 gap-6 p-6">
      {products.map((p, idx) => (
        <a
          href={p.url}
          key={idx}
          className="rounded-2xl shadow hover:shadow-lg transition p-4 border border-gray-100 bg-white"
        >
          <Image
            src={p.image.src + ".jpeg"}
            alt={p.image.alt}
            width={150}
            height={150}
            className="w-full h-auto object-cover rounded-lg"
          />
          <h3 className="font-semibold text-lg my-3">{p.title}</h3>
          <p className="text-gray-500 text-sm">{p.description}</p>
          <p className="text-blue-600 font-bold mt-2">&euro;{p.price}</p>
          <p className="text-xs text-gray-400 mt-1">
            {p.color} | {p.size} | {p.type}
          </p>
        </a>
      ))}
    </div>
  );
};
