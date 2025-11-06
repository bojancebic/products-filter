"use client";

import { useQuery } from "@tanstack/react-query";
import { ProductsApiResponse } from "../types/Product";

export function useProductsQuery() {
  return useQuery<ProductsApiResponse, Error>({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await fetch("http://localhost:3001/");
      if (!res.ok) throw new Error("Failed to fetch products");
      return res.json();
    },
  });
}