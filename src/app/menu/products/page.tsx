import React, { Suspense } from "react";
import { getProducts } from "@/actions/products";
import ProductsClient from "./ProductsClient";

// Server Component - Fetches initial data
const ProductsPage = async () => {
  // Fetch products on the server
  const initialData = await getProducts();

  return (
    <div className="min-h-screen w-full ">
      <ProductsClient initialData={initialData} />
    </div>
  );
};

export default ProductsPage;
