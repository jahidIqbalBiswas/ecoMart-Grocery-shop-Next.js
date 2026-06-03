"use client";

import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { useCart } from "@/context/CartContext";
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import Link from "next/link";
import React from "react";

export const SideCart: React.FC = () => {
  const {
    cart,
    cartTotal,
    isCartOpen,
    setCartOpen,
    updateQuantity,
    removeFromCart,
  } = useCart();

  return (
    <Sheet open={isCartOpen} onOpenChange={setCartOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col h-full bg-white p-0 border-l border-slate-100 shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-slate-150">
          <div className="flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-brand-primary" />
            <SheetTitle className="font-semibold text-lg text-slate-800">
              Your Shopping Cart
            </SheetTitle>
          </div>
          <SheetClose className="rounded-full p-1 hover:bg-slate-100 transition-colors">
            <X className="h-5 w-5 text-slate-500" />
            <span className="sr-only">Close</span>
          </SheetClose>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-center space-y-4">
              <div className="bg-slate-50 p-4 rounded-full text-slate-300">
                <ShoppingBag className="h-12 w-12" />
              </div>
              <div>
                <p className="font-medium text-slate-700">Your cart is empty</p>
                <p className="text-sm text-slate-400 mt-1">
                  Add items from our catalog to get started
                </p>
              </div>
              <SheetClose>
                <Link
                  href="/shop"
                  className="bg-brand-primary hover:bg-brand-dark text-white px-5 py-2 rounded-full font-medium text-sm transition-colors shadow-sm"
                >
                  Shop Now
                </Link>
              </SheetClose>
            </div>
          ) : (
            cart.map((item) => (
              <div
                key={`${item.productId}-${item.variantId || "base"}`}
                className="flex items-start gap-3 p-3 bg-slate-50 rounded-xl border border-slate-100 hover:border-slate-200 transition-colors"
              >
                {/* Product Image */}
                <div className="relative h-16 w-16 rounded-lg overflow-hidden border border-slate-200 bg-white flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="object-cover h-full w-full"
                  />
                </div>

                {/* Info & Quantity controls */}
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-slate-800 truncate">
                    {item.title}
                  </h4>
                  {item.variantName && (
                    <span className="text-xs font-semibold text-brand-primary bg-brand-primary/10 px-2 py-0.5 rounded-full inline-block mt-1">
                      {item.variantName}
                    </span>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    {/* Quantity Selector */}
                    <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity - 1,
                            item.variantId,
                          )
                        }
                        className="p-1 px-2 hover:bg-slate-100 text-slate-500 transition-colors"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="px-2 text-xs font-medium text-slate-700 min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.quantity + 1,
                            item.variantId,
                          )
                        }
                        className="p-1 px-2 hover:bg-slate-100 text-slate-500 transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>

                    {/* Price display */}
                    <div className="text-right">
                      <p className="text-xs text-slate-400">
                        {item.quantity} x {item.price} ৳
                      </p>
                      <p className="font-bold text-sm text-brand-dark">
                        {item.price * item.quantity} ৳
                      </p>
                    </div>
                  </div>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => removeFromCart(item.productId, item.variantId)}
                  className="text-slate-300 hover:text-red-500 p-1 self-start transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer actions */}
        {cart.length > 0 && (
          <div className="p-4 border-t border-slate-100 bg-slate-50 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-slate-500 font-medium">Subtotal</span>
              <span className="font-extrabold text-xl text-brand-dark">
                {cartTotal} ৳
              </span>
            </div>
            <p className="text-xs text-slate-400">
              Shipping and taxes calculated at checkout. Free shipping on orders
              over 1000 ৳.
            </p>
            <div className="flex flex-col gap-2">
              <SheetClose>
                <Link
                  href="/checkout"
                  className="w-full bg-brand-primary hover:bg-brand-dark text-white p-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-md group"
                >
                  Checkout Now
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </SheetClose>
              <SheetClose>
                <button
                  onClick={() => setCartOpen(false)}
                  className="w-full bg-transparent hover:bg-slate-100 text-slate-600 p-2 rounded-xl text-sm font-medium transition-colors"
                >
                  Continue Shopping
                </button>
              </SheetClose>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
};
