"use client";

import React, { useState } from "react";
import { Product } from "@/types/products/api";
import Image from "next/image";
import DynamicIcons from "./icon";
import Button from "./button";
import { useCart } from "@/contexts/CartContext";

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

  return (
    <div className="bg-[#2d2529] grid grid-cols-3 max-w-[468px] h-[210px] rounded-2xl relative shadow-xl p-3 hover:shadow-2xl transition-shadow">
      {/* Image Section */}
      <div className="col-span-1 flex flex-col items-center justify-start p-1">
        <div className="relative w-full  rounded-lg overflow-hidden">
          {hasMultipleImages ? (
            <>
              <Image
                src={currentImage}
                alt={product.title}
                width={110}
                height={110}
                className="object-cover"
                priority
              />
              {/* Image Navigation */}
              <div className="absolute inset-0 flex items-center justify-between opacity-0 hover:opacity-100 transition-opacity bg-black/20">
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handlePrevImage}
                  className="bg-black/50! text-white! hover:bg-black/70! m-1!"
                >
                  <DynamicIcons name="chevron-right" size={16} />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={handleNextImage}
                  className="bg-black/50! text-white! hover:bg-black/70! m-1!"
                >
                  <DynamicIcons name="chevron-left" size={16} />
                </Button>
              </div>
              {/* Image Indicators */}
              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                {product.images.map((_, index) => (
                  <button
                    key={index}
                    onClick={(e) => {
                      e.stopPropagation();
                      setCurrentImageIndex(index);
                    }}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${
                      index === currentImageIndex
                        ? "bg-[#c23e78] w-4"
                        : "bg-white/50"
                    }`}
                  />
                ))}
              </div>
            </>
          ) : (
            <Image
              src={product.thumbnail}
              alt={product.title}
              width={110}
              height={110}
              className="object-cover"
            />
          )}
        </div>

        {/* Add to Cart Button */}
        <div className="grid grid-cols-3 items-center justify-end w-full -mt-3 z-10 rounded-2xl">
          {isInCart ? (
            <div className="flex items-center gap-2 bg-[#c23e78] w-full rounded-2xl">
              <Button
                onClick={() =>
                  updateQuantity(product.id, cartItem!.quantity - 1)
                }
              >
                <DynamicIcons name="minus" color="white"/>
              </Button>
              <span className="text-white font-bold text-sm min-w-5 text-center">
                {cartItem?.quantity || 0}
              </span>
              <Button
                className="text-white"
                variant="primary"
                onClick={() =>
                  updateQuantity(product.id, cartItem!.quantity + 1)
                }
              >
                <DynamicIcons name="plus" />
              </Button>
            </div>
          ) : (
            <Button
              className="rounded-xl text-white "
              variant="primary"
              onClick={() => addToCart(product)}
            >
              <DynamicIcons name="plus" />
            </Button>
          )}

          {/* <div
            className={`${
              isInCart ? "col-span-3" : "col-span-1"
            } transition-all duration-200 bg-[#c23e78] rounded-2xl flex items-center`}
          >
            <button
              // onClick={() => updateQuantity(product.id, cartItem!.quantity - 1)}
            >
              <DynamicIcons name="minus" color="white" />
            </button>

            <span className="text-white font-bold text-sm min-w-5 text-center">
              {cartItem?.quantity || 0}
            </span>

            <button
              className={`flex w-10 h-10 rounded-xl bg-[#c23e78] items-center justify-center text-white transition-all duration-200 `}
              onClick={() => addToCart(product)}
            >
              <DynamicIcons name="plus" className="text-white" />
            </button>
          </div> */}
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
