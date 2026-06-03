"use client";

import { useCart } from "@/context/CartContext";
import { Product, ProductVariant } from "@/data/products";
import { Check, MessageCircle, ShoppingCart, Star } from "lucide-react";
import React, { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setCartOpen } = useCart();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(
    product.hasVariants && product.variants ? product.variants[0] : null,
  );
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  const handleAddClick = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.hasVariants) {
      setIsDialogOpen(true);
    } else {
      addToCart(product, 1);
      triggerSuccess();
    }
  };

  const triggerSuccess = () => {
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleConfirmAdd = () => {
    if (product.hasVariants && selectedVariant) {
      addToCart(product, quantity, selectedVariant.id);
      setIsDialogOpen(false);
      triggerSuccess();
    }
  };

  const handleBuyNow = () => {
    if (product.hasVariants && selectedVariant) {
      addToCart(product, quantity, selectedVariant.id);
      setIsDialogOpen(false);
      setCartOpen(true);
    }
  };

  const handleWhatsAppOrder = () => {
    const phone = "8801700000000"; // Default merchant phone
    let text = `আমি এই প্রোডাক্টটি কিনতে চাচ্ছি:\n*${product.title}*`;
    if (product.hasVariants && selectedVariant) {
      text += ` (${selectedVariant.name}) - Price: ${selectedVariant.price} ৳`;
    } else {
      text += ` - Price: ${product.basePrice} ৳`;
    }
    text += `\nQuantity: ${quantity}`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      <div className="group bg-white border border-slate-100 hover:border-brand-primary rounded-2xl overflow-hidden transition-all duration-300 shadow-sm hover:shadow-md flex flex-col h-full relative">
        {/* Discount Badge */}
        {product.id.includes("lentil") ||
        product.id.includes("atta") ||
        product.id.includes("molasses") ? (
          <span className="absolute top-3 left-3 bg-brand-discount text-white text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full z-10 shadow-sm animate-pulse">
            On Sale
          </span>
        ) : null}

        {/* Product Image */}
        <div className="relative pt-[100%] bg-slate-50 overflow-hidden cursor-pointer">
          <img
            src={product.image}
            alt={product.title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Info Area */}
        <div className="p-4 flex-1 flex flex-col justify-between">
          <div className="space-y-1.5">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              {product.subcategory}
            </span>
            <h3 className="font-bold text-sm text-slate-800 line-clamp-2 hover:text-brand-primary cursor-pointer transition-colors leading-tight">
              {product.title}
            </h3>

            {/* Stars */}
            <div className="flex items-center gap-0.5">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.rating)
                      ? "text-yellow-400 fill-yellow-400"
                      : "text-slate-200"
                  }`}
                />
              ))}
              <span className="text-[10px] font-semibold text-slate-400 ml-1">
                ({product.rating})
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-4 gap-2 pt-2 border-t border-slate-50">
            {/* Price */}
            <div>
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider leading-none">
                Price
              </p>
              <p className="font-extrabold text-brand-dark text-base mt-1">
                {product.hasVariants && product.variants
                  ? `${product.variants[0].price} ৳ – ${product.variants[product.variants.length - 1].price} ৳`
                  : `${product.basePrice} ৳`}
              </p>
            </div>

            {/* Add Button */}
            <button
              onClick={handleAddClick}
              className={`p-2.5 px-4 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm ${
                isAdded
                  ? "bg-emerald-500 text-white"
                  : "bg-brand-primary hover:bg-brand-dark text-white active:scale-95"
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="h-4 w-4" />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-4 w-4" />
                  <span>Add</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Variation Options Popup Dialog */}
      {isDialogOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-3xl w-full max-w-md overflow-hidden shadow-2xl border border-slate-100 flex flex-col animate-in fade-in zoom-in duration-200">
            {/* Header */}
            <div className="relative p-6 pb-4 border-b border-slate-50 flex items-start gap-4">
              <img
                src={product.image}
                alt={product.title}
                className="h-20 w-20 rounded-2xl object-cover border border-slate-100 bg-slate-50"
              />
              <div className="flex-1 min-w-0 pr-6">
                <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest">
                  {product.category}
                </span>
                <h3 className="font-bold text-base text-slate-800 leading-tight mt-0.5">
                  {product.title}
                </h3>
                <p className="font-black text-xl text-brand-dark mt-2">
                  {selectedVariant
                    ? `${selectedVariant.price} ৳`
                    : `${product.basePrice} ৳`}
                </p>
              </div>
              <button
                onClick={() => setIsDialogOpen(false)}
                className="absolute top-4 right-4 rounded-full p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-5">
              {/* Option description */}
              <div>
                <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Select Package Options
                </label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {product.variants?.map((variant) => (
                    <button
                      key={variant.id}
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-4 py-2 rounded-xl text-xs font-bold transition-all border ${
                        selectedVariant?.id === variant.id
                          ? "bg-brand-primary/10 border-brand-primary text-brand-dark"
                          : "border-slate-200 text-slate-600 hover:border-slate-300"
                      }`}
                    >
                      {variant.name} - {variant.price} ৳
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity */}
              <div className="flex items-center justify-between border-t border-b border-slate-50 py-3">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Quantity
                </span>
                <div className="flex items-center border border-slate-200 rounded-xl bg-white overflow-hidden shadow-sm">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-2 px-3 hover:bg-slate-100 text-slate-500 font-bold transition-colors"
                  >
                    -
                  </button>
                  <span className="px-4 text-sm font-bold text-slate-700 min-w-[32px] text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-2 px-3 hover:bg-slate-100 text-slate-500 font-bold transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="p-6 bg-slate-50 grid grid-cols-2 gap-3 border-t border-slate-100">
              <button
                onClick={handleConfirmAdd}
                className="w-full bg-slate-200 hover:bg-slate-300 text-slate-700 p-3.5 rounded-2xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <ShoppingCart className="h-4 w-4" />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                className="w-full bg-brand-primary hover:bg-brand-dark text-white p-3.5 rounded-2xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-md shadow-brand-primary/10"
              >
                Buy Now
              </button>
              <button
                onClick={handleWhatsAppOrder}
                className="col-span-2 w-full bg-emerald-600 hover:bg-emerald-700 text-white p-3.5 rounded-2xl font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="h-4 w-4" />
                Order on WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Local X icon implementation for popup closing if lucide-react X causes any issue
const X: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);
