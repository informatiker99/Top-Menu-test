"use server";

import { Product, ProductsResponse } from "@/types/products/api";

const API_URL = "https://dummyjson.com/products";

export async function getProducts(): Promise<ProductsResponse> {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 60 }, //  every 60 seconds
    });

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    const data: ProductsResponse = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
}

export async function getProductById(id: number): Promise<Product> {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      next: { revalidate: 60 },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch product ${id}`);
    }

    const data: Product = await response.json();
    return data;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
}

