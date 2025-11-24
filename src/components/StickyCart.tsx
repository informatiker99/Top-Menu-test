"use client";

import React from "react";
import { useCart } from "@/contexts/CartContext";
import DynamicIcons from "./icon";

const StickyCart: React.FC = () => {
  const { cart, updateQuantity, removeFromCart, clearCart } = useCart();

  if (cart.totalItems === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-0  z-50 bg-[#c23e78]  shadow-2xl rounded-lg  max-w-[500px]  ">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Cart Summary */}
          <div className="flex items-center gap-4 flex-1 overflow-hidden">
            <div className="flex items-center gap-2 text-white">
              <DynamicIcons name="shopping-cart" color="#c23e78" />
              <span className="font-bold text-lg bg-[#241b20] size-6 flex items-center justify-center rounded-full ">
                {cart.totalItems} 
              </span>
              <span>مشاهده سبد خرید</span>
            </div>

            {/* Cart Items Preview */}
            {/* <div className="flex items-center gap-2 overflow-x-auto flex-1">
              {cart.items.slice(0, 5).map((item) => (
                <div
                  key={item.product.id}
                  className="flex items-center gap-2 bg-[#2d2529] rounded-lg p-2 min-w-[200px] flex-shrink-0"
                >
                  <div className="relative w-12 h-12 rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white text-xs truncate">
                      {item.product.title}
                    </p>
                    <p className="text-[#c23e78] text-xs font-bold">
                      {item.quantity}x
                    </p>
                  </div>
                  <div className="flex items-center gap-1">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity - 1)
                      }
                      className="p-1! size-6!"
                    >
                      <DynamicIcons name="minus" size={14} color="#fff" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() =>
                        updateQuantity(item.product.id, item.quantity + 1)
                      }
                      className="p-1! size-6!"
                    >
                      <DynamicIcons name="plus" size={14} color="#fff" />
                    </Button>
                    <Button
                      size="sm"
                      variant="danger"
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-1! size-6!"
                    >
                      <DynamicIcons name="x" size={14} color="#fff" />
                    </Button>
                  </div>
                </div>
              ))}
              {cart.items.length > 5 && (
                <div className="flex items-center justify-center min-w-[100px] text-white">
                  +{cart.items.length - 5} بیشتر
                </div>
              )}
            </div> */}
          </div>

          {/* Total Price and Actions */}
          <div className="flex items-center gap-3 ">
            <div className="text-right">
              <p className="text-white font-bold text-lg">
                {cart.totalPrice} تومان
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StickyCart;
