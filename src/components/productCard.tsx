"use client";

import React, { useState } from "react";
import { Product } from "@/types/products/api";
import Image from "next/image";
import Button from "./button";
import { useCart } from "@/contexts/CartContext";
import { Minus, Plus } from "lucide-react";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, updateQuantity, cart } = useCart();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const hasMultipleImages = product.images && product.images.length > 1;

  const currentImage = hasMultipleImages
    ? product.images[currentImageIndex]
    : product.thumbnail;

  const discountedPrice = Math.round(
    product.price * (1 - product.discountPercentage / 100)
  );

  const isInCart = cart.items.some((item) => item.product.id === product.id);
  const cartItem = cart.items.find((item) => item.product.id === product.id);

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasMultipleImages) {
      setCurrentImageIndex((prev) => (prev + 1) % product.images.length);
    }
  };

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (hasMultipleImages) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? product.images.length - 1 : prev - 1
      );
    }
  };

  if (hasMultipleImages) {
    return (
      <div
        className="relative w-full max-w-[478px] rounded-2xl bg-[#241b20] shadow-xl border overflow-hidden p-3 flex flex-col h-[406px] justify-end"
        style={{
          backgroundImage: `url(${currentImage})`,
          backgroundSize: "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
          className="absolute inset-0 text-white -z-10
     bg-[linear-gradient(to_top,rgba(0,0,0,0.40),rgba(0,0,0,0))]
"
        ></div>
        {/* Badge */}
        <div className="absolute top-5 right-0 backdrop-blur-md bg-white/10 border border-white   text-white rounded-l-lg border-r-0 text-xs font-bold whitespace-nowrap p-3">
          پیشنهاد مجموعه
        </div>

        {/* Image Slider (Static Mock) */}
        {/* <div className="relative w-full h-60 rounded-xl overflow-hidden">
          <Image
            src={currentImage}
            alt="product image"
            fill
            className="object-contain w-full "
          />
        </div> */}

        {/* Titles */}
        <div className="mt-4">
          <p className="text-white font-bold text-lg">{product.title}</p>
        </div>

        {/* Description */}
        <div className="text-gray-300 text-sm mt-3 space-y-1">
          <p className="truncate"> {product.description}</p>
        </div>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between pt-3">
          {/* Add Button */}
          <div className="grid grid-cols-3 items-center  rounded-2x gap-3">
            {isInCart && (
              <Button
                size="sm"
                className="rounded-xl text-white"
                variant="primary"
                onClick={() => updateQuantity(product.id, -1)}
              >
                <Minus />
              </Button>
            )}
            <Button
              size="sm"
              className={`rounded-xl text-white`}
              variant="primary"
              onClick={() => addToCart(product)}
            >
              <Plus />
            </Button>
          </div>

          {/* Price */}
          <div className="text-white text-lg font-bold flex gap-1 items-center">
            <span>{product.price}</span>
            <span className="text-gray-300 text-sm">تومان</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#2d2529] grid grid-cols-3 max-w-[468px] h-[210px] rounded-2xl relative shadow-xl p-3   ">
      {/* Image Section */}
      <div className="col-span-1 flex flex-col items-center justify-start p-1">
        <div className="relative w-full  rounded-lg overflow-hidden">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={110}
            height={110}
            className="object-cover"
          />
        </div>

        {/* Add to Cart Button */}
        <div className="grid grid-cols-3 items-center justify-end w-full -mt-3 z-10 rounded-2x gap-3">
          {isInCart && (
            <Button
              size="sm"
              className="rounded-xl text-white "
              variant="primary"
              onClick={() => updateQuantity(product.id, -1)}
            >
              <Minus />
            </Button>
          )}
          <Button
            size="sm"
            className={`rounded-xl text-white`}
            variant="primary"
            onClick={() => addToCart(product)}
          >
            <Plus />
          </Button>
        </div>
      </div>
      {/* Card header */}
      <div className="col-span-2 flex flex-col justify-between">
        <div className="flex  justify-between items-center w-full gap-3">
          <div className="flex items-center w-full">
            <p className="text-white w-full text-end text-sm font-medium line-clamp-2">
              {product.title}
            </p>
          </div>
          {product.discountPercentage > 0 && (
            <div className="flex flex-col bg-red-500 text-white h-[45px] rounded-b-md p-1.5 ">
              <p className="text-xs font-bold">
                {Math.round(product.discountPercentage)}%
              </p>
              <p className="text-xs font-bold">تحفیف</p>
            </div>
          )}
        </div>

        <div className="flex-1 overflow-hidden flex items-center">
          <p className="text-[#afafb9] text-xs line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Price */}
        <div>
          {product.discountPercentage > 0 ? (
            <div className="flex gap-2 flex-col items-end">
              <p className="text-xs line-through text-gray-400">
                {product.price} تومان
              </p>
              <p className="text-lg font-bold text-[#ffffff]">
                {discountedPrice} تومان
              </p>
            </div>
          ) : (
            <p className="text-[#ffffff] font-bold text-lg text-end">
              {product.price} تومان
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
