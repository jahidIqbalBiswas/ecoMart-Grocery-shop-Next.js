"use client";

import React from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Home, Search, ShoppingCart, User, Grid } from "lucide-react";
import { useRouter } from "next/navigation";

export const MobileNavbar: React.FC = () => {
  const { cartCount, setCartOpen } = useCart();
  const router = useRouter();

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-slate-100 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] h-16 flex items-center justify-around px-4">
      {/* Home */}
      <Link href="/" className="flex flex-col items-center justify-center text-slate-500 hover:text-brand-primary active:scale-95 transition-all w-12 h-full">
        <Home className="h-5 w-5" />
        <span className="text-[10px] font-bold mt-1">Home</span>
      </Link>

      {/* Categories / Shop */}
      <Link href="/shop" className="flex flex-col items-center justify-center text-slate-500 hover:text-brand-primary active:scale-95 transition-all w-12 h-full">
        <Grid className="h-5 w-5" />
        <span className="text-[10px] font-bold mt-1">Shop</span>
      </Link>

      {/* Cart (Trigger Side Cart) */}
      <button
        onClick={() => setCartOpen(true)}
        className="relative flex flex-col items-center justify-center text-slate-500 hover:text-brand-primary active:scale-95 transition-all w-12 h-full"
      >
        <div className="relative">
          <ShoppingCart className="h-5 w-5" />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-brand-discount text-white text-[9px] font-bold h-4 w-4 rounded-full flex items-center justify-center border border-white">
              {cartCount}
            </span>
          )}
        </div>
        <span className="text-[10px] font-bold mt-1">Cart</span>
      </button>

      {/* Account */}
      <Link href="/my-account" className="flex flex-col items-center justify-center text-slate-500 hover:text-brand-primary active:scale-95 transition-all w-12 h-full">
        <User className="h-5 w-5" />
        <span className="text-[10px] font-bold mt-1">Account</span>
      </Link>
    </div>
  );
};
