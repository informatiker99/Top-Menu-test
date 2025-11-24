import { getProducts } from "@/actions/products";
import ProductsClient from "./ProductsClient";
import StickyCart from "@/components/StickyCart";

const ProductsPage = async () => {
  const initialData = await getProducts();

  return (
    <div className="min-h-screen flex w-full justify-center p-3">
      <ProductsClient initialData={initialData} />
      <StickyCart />
    </div>
  );
};

export default ProductsPage;
