import React, { Suspense } from "react";
import { getProducts } from "@/actions/products";
import ProductsClient from "./ProductsClient";

// Server Component - Fetches initial data
const ProductsPage = async () => {
  // Fetch products on the server
  const initialData = await getProducts();

  return (
    <div className="min-h-screen flex w-full justify-center p-3">
      <ProductsClient initialData={initialData} />
    </div>
  );
};

export default ProductsPage;
