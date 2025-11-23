"use client";

import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/actions/products";
import { ProductsResponse } from "@/types/products/api";

export function useProducts() {
  return useQuery<ProductsResponse>({
    queryKey: ["products"],
    queryFn: async () => {
      // This will call the server action
      return await getProducts();
    },
    staleTime: 60 * 1000, // 1 minute
    gcTime: 5 * 60 * 1000, // 5 minutes
  });
}

