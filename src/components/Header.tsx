"use client";

import { useCart } from "@/context/CartContext";
import { Product, products } from "@/data/products";
import {
  ArrowRight,
  ClipboardList,
  Menu,
  Search,
  ShoppingBasket,
  User,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { SideCart } from "./SideCart";

export const Header: React.FC = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { cartCount, cartTotal, setCartOpen } = useCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);

  // Sync search query from URL if on shop page
  useEffect(() => {
    const q = searchParams.get("search");
    if (q) {
      setSearchQuery(q);
    }
  }, [searchParams]);

  // Handle instant search results
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const query = searchQuery.toLowerCase();
      const filtered = products.filter(
        (product) =>
          product.title.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.subcategory.toLowerCase().includes(query),
      );
      setSearchResults(filtered.slice(0, 5)); // Limit to 5 results
    } else {
      setSearchResults([]);
    }
  }, [searchQuery]);

  // Close search dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setIsSearchFocused(false);
      router.push(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const selectSearchResult = (productId: string) => {
    setIsSearchFocused(false);
    setSearchQuery("");
    router.push(`/shop?product=${productId}`);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white border-b border-slate-100 shadow-sm">
        {/* Main top header */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 group flex-shrink-0"
          >
            <div className="bg-brand-primary p-2.5 rounded-xl shadow-md group-hover:scale-105 transition-transform">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-6 w-6 text-white"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2z" />
                <path d="M9 22v-4H5v-4H1" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-2xl tracking-tight text-brand-dark leading-none">
                Eco<span className="text-brand-primary">Mart</span>
              </span>
              <span className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">
                Organic & Fresh
              </span>
            </div>
          </Link>

          {/* Search bar */}
          <div
            ref={searchRef}
            className="hidden md:flex flex-1 max-w-lg relative"
          >
            <form
              onSubmit={handleSearchSubmit}
              className="w-full flex items-center"
            >
              <input
                type="text"
                placeholder="Search premium organic groceries..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                className="w-full pl-5 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-brand-primary/20 focus:border-brand-primary text-sm font-medium text-slate-800 transition-all placeholder:text-slate-400"
              />
              <button
                type="submit"
                className="absolute right-2 p-2 bg-brand-primary hover:bg-brand-dark text-white rounded-full transition-colors shadow-sm"
              >
                <Search className="h-4 w-4" />
              </button>
            </form>

            {/* Instant Search Results Dropdown */}
            {isSearchFocused && searchResults.length > 0 && (
              <div className="absolute top-full left-0 w-full bg-white border border-slate-100 rounded-2xl shadow-xl mt-2 overflow-hidden z-50">
                <div className="p-3 bg-slate-50 text-[10px] font-bold tracking-wider text-slate-400 uppercase border-b border-slate-100">
                  Products Found
                </div>
                <div className="divide-y divide-slate-50">
                  {searchResults.map((product) => (
                    <button
                      key={product.id}
                      onClick={() => selectSearchResult(product.id)}
                      className="w-full flex items-center gap-3 p-3 hover:bg-slate-50 text-left transition-colors"
                    >
                      <img
                        src={product.image}
                        alt={product.title}
                        className="h-10 w-10 rounded-lg object-cover bg-slate-100 flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-xs text-slate-800 truncate">
                          {product.title}
                        </p>
                        <p className="text-[10px] text-brand-primary font-medium">
                          {product.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-xs text-slate-900">
                          {product.hasVariants && product.variants
                            ? `${product.variants[0].price} ৳ – ${product.variants[product.variants.length - 1].price} ৳`
                            : `${product.basePrice} ৳`}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  onClick={handleSearchSubmit}
                  className="w-full p-3 bg-slate-50 hover:bg-slate-100 text-center text-xs font-bold text-brand-primary flex items-center justify-center gap-1 border-t border-slate-100 transition-colors"
                >
                  View All Search Results
                  <ArrowRight className="h-3 w-3" />
                </button>
              </div>
            )}
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-3">
            {/* Account */}
            <Link
              href="https://wa.me/+8801576772499"
              target="_blank"
              className="p-2.5 text-slate-500 hover:text-brand-primary hover:bg-slate-50 rounded-xl transition-all"
            >
              <User className="h-6 w-6" />
            </Link>

            {/* Shopping Cart button */}
            <button
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 bg-brand-bg-light hover:bg-brand-primary/10 border border-brand-border px-4 py-2.5 rounded-xl text-brand-dark transition-all"
            >
              <div className="relative">
                <ShoppingBasket className="h-6 w-6 text-brand-primary" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-brand-discount text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                    {cartCount}
                  </span>
                )}
              </div>
              <div className="text-left hidden sm:block">
                <p className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                  Cart Total
                </p>
                <p className="font-extrabold text-xs text-brand-dark leading-none mt-0.5">
                  {cartTotal} ৳
                </p>
              </div>
            </button>

            {/* Mobile menu trigger */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-all"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Desktop navigation bar */}
        <nav className="hidden md:block bg-brand-dark border-t border-brand-primary/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
            <ul className="flex items-center gap-8 text-sm font-semibold text-white/90">
              <li>
                <Link
                  href="/"
                  className="hover:text-white transition-colors py-3 inline-block"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  className="hover:text-white transition-colors py-3 inline-block"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?filter=offers"
                  className="hover:text-white transition-colors py-3 inline-block text-yellow-300"
                >
                  Deals & Offers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?filter=new-arrivals"
                  className="hover:text-white transition-colors py-3 inline-block"
                >
                  New Arrival
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Vegan Meat"
                  className="hover:text-white transition-colors py-3 inline-block"
                >
                  Organic Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Vegetables & Fruits"
                  className="hover:text-white transition-colors py-3 inline-block"
                >
                  Vegetables
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=SeaFood"
                  className="hover:text-white transition-colors py-3 inline-block"
                >
                  Fish and Meat
                </Link>
              </li>
              <li>
                <a
                  href="https://wa.me/+8801576772499"
                  target="_blank"
                  className="hover:text-white transition-colors py-3 inline-block"
                >
                  Help & Support
                </a>
              </li>
            </ul>

            {/* Track Order CTA */}
            <Link
              href="/track-order"
              className="bg-brand-primary hover:bg-brand-primary-dark text-white px-4 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <ClipboardList className="h-4.5 w-4.5" />
              Track Order
            </Link>
          </div>
        </nav>

        {/* Mobile menu panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden border-t border-slate-100 bg-white p-4 space-y-4 shadow-inner">
            {/* Search Input for Mobile */}
            <form
              onSubmit={handleSearchSubmit}
              className="relative flex items-center"
            >
              <input
                type="text"
                placeholder="Search grocery..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-4 pr-10 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:outline-none focus:ring-1 focus:ring-brand-primary"
              />
              <button type="submit" className="absolute right-3 text-slate-400">
                <Search className="h-4 w-4" />
              </button>
            </form>

            <ul className="space-y-2.5 font-bold text-sm text-slate-700">
              <li>
                <Link
                  href="/"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 hover:bg-slate-50 rounded-lg hover:text-brand-primary"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/shop"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 hover:bg-slate-50 rounded-lg hover:text-brand-primary"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?filter=offers"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 hover:bg-slate-50 rounded-lg text-brand-discount"
                >
                  Deals & Offers
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?filter=new-arrivals"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 hover:bg-slate-50 rounded-lg hover:text-brand-primary"
                >
                  New Arrival
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Vegan Meat"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 hover:bg-slate-50 rounded-lg hover:text-brand-primary"
                >
                  Organic Products
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=Vegetables & Fruits"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 hover:bg-slate-50 rounded-lg hover:text-brand-primary"
                >
                  Vegetables
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?category=SeaFood"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 hover:bg-slate-50 rounded-lg hover:text-brand-primary"
                >
                  Fish & Meat
                </Link>
              </li>
              <li className="border-t border-slate-100 pt-2.5">
                <Link
                  href="/track-order"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block p-2 text-brand-primary flex items-center gap-2"
                >
                  <ClipboardList className="h-4 w-4" />
                  Track Order
                </Link>
              </li>
            </ul>
          </div>
        )}
      </header>

      {/* Side Cart Drawer */}
      <SideCart />
    </>
  );
};
