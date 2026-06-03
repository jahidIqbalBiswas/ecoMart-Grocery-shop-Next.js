"use client";

import { Suspense } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileNavbar } from "@/components/MobileNavbar";
import { ProductCard } from "@/components/ProductCard";
import { Product, products } from "@/data/products";
import { ArrowUpDown, Filter, SlidersHorizontal } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useMemo, useState } from "react";

export default function ShopPage() {
  return (
    <Suspense fallback={null}>
      <ShopClient />
    </Suspense>
  );
}

function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const querySearch = searchParams.get("search") || "";
  const queryCategory = searchParams.get("category") || "";
  const queryProduct = searchParams.get("product") || "";

  const [searchVal, setSearchVal] = useState(querySearch);
  const [selectedCategory, setSelectedCategory] = useState(queryCategory);
  const [priceRange, setPriceRange] = useState(2500);
  const [sortBy, setSortBy] = useState("default");

  const categories = useMemo(
    () => Array.from(new Set(products.map((p) => p.category))),
    [],
  );

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        searchVal.trim() === "" ||
        product.title.toLowerCase().includes(searchVal.toLowerCase()) ||
        product.category.toLowerCase().includes(searchVal.toLowerCase()) ||
        product.subcategory.toLowerCase().includes(searchVal.toLowerCase());

      const matchesCategory =
        selectedCategory === "" || product.category === selectedCategory;

      const getProductPrice = () => {
        if (product.hasVariants && product.variants) {
          return product.variants[0].price;
        }
        return product.basePrice;
      };

      const matchesPrice = getProductPrice() <= priceRange;

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [priceRange, searchVal, selectedCategory]);

  const sortedProducts = useMemo(() => {
    const list = [...filteredProducts];
    list.sort((a, b) => {
      const getPrice = (p: Product) => {
        if (p.hasVariants && p.variants) return p.variants[0].price;
        return p.basePrice;
      };

      if (sortBy === "price-asc") return getPrice(a) - getPrice(b);
      if (sortBy === "price-desc") return getPrice(b) - getPrice(a);
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });
    return list;
  }, [filteredProducts, sortBy]);

  const clearFilters = () => {
    setSearchVal("");
    setSelectedCategory("");
    setPriceRange(2500);
    setSortBy("default");
    router.push("/shop");
  };

  return (
    <>
      <Header />

      <main className="flex-1 bg-slate-50/50 pb-16 md:pb-12">
        <section className="bg-brand-dark text-white py-12 text-center relative overflow-hidden">
          <div className="absolute inset-0 bg-brand-primary/10 mix-blend-overlay z-0" />
          <div className="relative z-10 max-w-7xl mx-auto px-4">
            <h1 className="text-3xl font-extrabold tracking-tight">
              EcoMart Grocery Shop
            </h1>
            <p className="text-xs text-white/70 mt-1 max-w-md mx-auto">
              Browse through our fresh, healthy, and organic groceries sourced
              directly from local farmers in Bangladesh.
            </p>
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="hidden lg:block bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-6 sticky top-24">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <span className="font-black text-slate-800 text-sm flex items-center gap-1.5">
                  <Filter className="h-4.5 w-4.5 text-brand-primary" />
                  Filter Products
                </span>
                <button
                  onClick={clearFilters}
                  className="text-xs text-slate-400 hover:text-brand-primary font-bold transition-colors"
                >
                  Clear All
                </button>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  Categories
                </h4>
                <div className="space-y-2">
                  <label className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer hover:text-slate-800">
                    <input
                      type="radio"
                      checked={selectedCategory === ""}
                      onChange={() => setSelectedCategory("")}
                      className="h-4 w-4 rounded-full accent-brand-primary border-slate-300"
                    />
                    <span
                      className={
                        selectedCategory === ""
                          ? "font-bold text-brand-primary"
                          : ""
                      }
                    >
                      All Categories
                    </span>
                  </label>

                  {categories.map((cat) => (
                    <label
                      key={cat}
                      className="flex items-center gap-2.5 text-xs text-slate-600 cursor-pointer hover:text-slate-800"
                    >
                      <input
                        type="radio"
                        checked={selectedCategory === cat}
                        onChange={() => setSelectedCategory(cat)}
                        className="h-4 w-4 rounded-full accent-brand-primary border-slate-300"
                      />
                      <span
                        className={
                          selectedCategory === cat
                            ? "font-bold text-brand-primary"
                            : ""
                        }
                      >
                        {cat}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-3 border-t border-slate-50 pt-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                    Max Price
                  </h4>
                  <span className="font-extrabold text-sm text-brand-dark">
                    {priceRange} ৳
                  </span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="2500"
                  step="10"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full accent-brand-primary bg-slate-100 rounded-lg appearance-none h-1.5 cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-bold">
                  <span>40 ৳</span>
                  <span>2,500 ৳</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-3 space-y-6">
              <div className="bg-white border border-slate-150 p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
                <div className="text-xs font-bold text-slate-500">
                  Showing{" "}
                  <span className="text-brand-primary font-black">
                    {sortedProducts.length}
                  </span>{" "}
                  products
                </div>

                <div className="flex items-center gap-3 self-end sm:self-auto">
                  <span className="text-xs font-bold text-slate-400 flex items-center gap-1">
                    <ArrowUpDown className="h-4 w-4" />
                    Sort By:
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-slate-50 border border-slate-200 text-xs font-bold text-slate-700 rounded-xl p-2 px-3 focus:outline-none focus:ring-1 focus:ring-brand-primary"
                  >
                    <option value="default">Featured / Default</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="rating">Average Rating</option>
                  </select>
                </div>
              </div>

              <div className="lg:hidden flex gap-2">
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="flex-1 bg-white border border-slate-200 text-xs font-bold text-slate-700 rounded-xl p-3 focus:outline-none shadow-sm"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>

                <select
                  value={priceRange.toString()}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="flex-1 bg-white border border-slate-200 text-xs font-bold text-slate-700 rounded-xl p-3 focus:outline-none shadow-sm"
                >
                  <option value="2500">Max Price: Any</option>
                  <option value="150">Max Price: 150 ৳</option>
                  <option value="500">Max Price: 500 ৳</option>
                  <option value="1000">Max Price: 1000 ৳</option>
                </select>
              </div>

              {sortedProducts.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center text-slate-400 flex flex-col items-center justify-center space-y-4">
                  <SlidersHorizontal className="h-12 w-12 text-slate-200 animate-pulse" />
                  <div>
                    <p className="font-bold text-slate-700">
                      No products match your criteria
                    </p>
                    <p className="text-xs mt-1 text-slate-400">
                      Try broadening your category selection or pricing filter
                    </p>
                  </div>
                  <button
                    onClick={clearFilters}
                    className="bg-brand-primary text-white text-xs font-bold px-4 py-2 rounded-full hover:bg-brand-dark"
                  >
                    Reset Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {sortedProducts.map((product) => (
                    <div key={product.id}>
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      </main>

      {queryProduct ? <ProductPopupDeepLink productId={queryProduct} /> : null}

      <Footer />
      <MobileNavbar />
    </>
  );
}

interface DeepLinkProps {
  productId: string;
}

const ProductPopupDeepLink: React.FC<DeepLinkProps> = ({ productId }) => {
  const matched = products.find((p) => p.id === productId);
  if (!matched) return null;

  return (
    <div className="hidden">
      <ProductCard product={matched} />
    </div>
  );
};
