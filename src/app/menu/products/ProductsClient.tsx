"use client";

import React from "react";
import { useQuery } from "@tanstack/react-query";
import { getProducts } from "@/actions/products";
import { ProductsResponse } from "@/types/products/api";
import ProductCard from "@/components/productCard";
import StickyCart from "@/components/StickyCart";

interface ProductsClientProps {
  initialData: ProductsResponse;
}

const ProductsClient: React.FC<ProductsClientProps> = ({ initialData }) => {
  // Use React Query for client-side caching and refetching
  const { data, isLoading, error } = useQuery<ProductsResponse>({
    queryKey: ["products"],
    queryFn: async () => {
      return await getProducts();
    },
    initialData, // Pass server-fetched data as initial data
    staleTime: 60 * 1000, // 1 minute
    gcTime: 5 * 60 * 1000, // 5 minutes
  });

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-red-500 text-lg">
          خطا در بارگذاری محصولات. لطفا دوباره تلاش کنید.
        </div>
      </div>
    );
  }

  if (isLoading && !data) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-white text-lg">در حال بارگذاری...</div>
      </div>
    );
  }

  if (!data || !data.products || data.products.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-white text-lg">محصولی یافت نشد.</div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-3 max-w-[500px] ">
      {data.products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      <StickyCart />
    </div>
  );
};

export default ProductsClient;
