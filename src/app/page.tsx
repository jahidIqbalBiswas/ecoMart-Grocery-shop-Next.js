"use client";

import { Header } from "@/components/Header";
import { MobileNavbar } from "@/components/MobileNavbar";
import { ProductCard } from "@/components/ProductCard";
import { products } from "@/data/products";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Leaf,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { Suspense, useState } from "react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("Vegetables & Fruits");
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    null,
  );

  // Hardcoded Categories list with round thumbnail images
  const categoriesList = [
    {
      name: "Vegetables & Fruits",
      image:
        "https://images.unsplash.com/photo-1542838132-92c53300491e?w=200&auto=format&fit=crop&q=60",
    },
    {
      name: "Vegan Meat",
      image:
        "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&auto=format&fit=crop&q=60",
    },
    {
      name: "Beverages",
      image:
        "https://images.unsplash.com/photo-1546173159-315724a31696?w=200&auto=format&fit=crop&q=60",
    },
    {
      name: "Bakery",
      image:
        "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&auto=format&fit=crop&q=60",
    },
    {
      name: "SeaFood",
      image:
        "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=200&auto=format&fit=crop&q=60",
    },
    {
      name: "Dairy",
      image:
        "https://images.unsplash.com/photo-1550583724-b2692b85b150?w=200&auto=format&fit=crop&q=60",
    },
  ];

  // Get unique subcategories for the active category
  const activeSubcategories = Array.from(
    new Set(
      products
        .filter((p) => p.category === activeTab)
        .map((p) => p.subcategory),
    ),
  );

  // Filter products by active tab & selected subcategory
  const filteredProducts = products.filter((product) => {
    const matchesTab = product.category === activeTab;
    const matchesSubcategory = selectedSubcategory
      ? product.subcategory === selectedSubcategory
      : true;
    return matchesTab && matchesSubcategory;
  });

  const handleTabChange = (categoryName: string) => {
    setActiveTab(categoryName);
    setSelectedSubcategory(null); // Reset subcategory filter
  };

  return (
    <>
      <Suspense fallback={null}>
        <Header />
      </Suspense>

      <main className="flex-1 pb-16 md:pb-0 bg-slate-50/50">
        {/* 1. Hero Section Slider (Faux Carousel) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
          <div className="relative rounded-3xl overflow-hidden shadow-lg h-[260px] sm:h-[380px] lg:h-[460px] bg-slate-800 flex items-center group">
            {/* Background Graphic */}
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/90 to-brand-primary/40 z-10" />
            <img
              src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&auto=format&fit=crop&q=80"
              alt="Premium groceries"
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-[1.01] transition-transform duration-700"
            />
            {/* Slide Info */}
            <div className="relative max-w-xl px-6 sm:px-12 lg:px-20 z-20 space-y-3 sm:space-y-6 text-white">
              <span className="bg-brand-primary text-white text-[10px] sm:text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full inline-block shadow-sm">
                100% Organic Grocery
              </span>
              <h1 className="font-extrabold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.1] drop-shadow-md">
                Healthy Food, <br className="hidden sm:inline" /> Healthy Life
              </h1>
              <p className="text-xs sm:text-sm text-white/80 font-medium max-w-md drop-shadow-sm line-clamp-2">
                Order fresh organic vegetables, fruits, date palm molasses, wild
                honey, and dairy products online and get fast home delivery in
                Dhaka.
              </p>
              <div className="pt-2">
                <Link
                  href="/shop"
                  className="bg-white hover:bg-brand-primary text-slate-800 hover:text-white px-5 sm:px-8 py-3 rounded-full font-extrabold text-xs sm:text-sm transition-all shadow-md inline-flex items-center gap-1.5 group"
                >
                  Shop Groceries
                  <ArrowRight className="h-4.5 w-4.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>

            {/* Slider navigation dots */}
            <div className="absolute bottom-4 right-8 z-20 flex gap-2">
              <span className="w-2.5 h-2.5 bg-white rounded-full cursor-pointer shadow-sm" />
              <span className="w-2.5 h-2.5 bg-white/40 rounded-full cursor-pointer hover:bg-white/70 transition-colors" />
              <span className="w-2.5 h-2.5 bg-white/40 rounded-full cursor-pointer hover:bg-white/70 transition-colors" />
            </div>
          </div>
        </section>

        {/* 2. Key Features Badges */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-brand-primary/10 p-2.5 rounded-xl text-brand-primary">
              <Leaf className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-slate-800">100% Organic</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Directly from organic farms
              </p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-brand-primary/10 p-2.5 rounded-xl text-brand-primary">
              <Truck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-slate-800">
                Fast Delivery
              </h4>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Quick home delivery in Dhaka
              </p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-brand-primary/10 p-2.5 rounded-xl text-brand-primary">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-slate-800">
                Premium Quality
              </h4>
              <p className="text-[10px] text-slate-400 mt-0.5">
                Strict quality checking
              </p>
            </div>
          </div>
          <div className="bg-white border border-slate-100 p-4 rounded-2xl flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
            <div className="bg-brand-primary/10 p-2.5 rounded-xl text-brand-primary">
              <RotateCcw className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-bold text-xs text-slate-800">Easy Returns</h4>
              <p className="text-[10px] text-slate-400 mt-0.5">
                No questions asked policy
              </p>
            </div>
          </div>
        </section>

        {/* 3. Category Carousel Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="font-extrabold text-lg sm:text-xl text-slate-800">
                Browse Categories
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Select a category to view items
              </p>
            </div>
            <div className="flex gap-2">
              <button className="p-2 border border-slate-200 hover:border-brand-primary text-slate-500 hover:text-brand-primary rounded-lg transition-colors bg-white">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button className="p-2 border border-slate-200 hover:border-brand-primary text-slate-500 hover:text-brand-primary rounded-lg transition-colors bg-white">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Horizontal scroll grid */}
          <div className="flex gap-4 overflow-x-auto pb-4 scrollbar-none snap-x">
            {categoriesList.map((category) => (
              <button
                key={category.name}
                onClick={() => handleTabChange(category.name)}
                className={`flex-shrink-0 w-28 sm:w-36 bg-white border rounded-2xl p-4 flex flex-col items-center text-center gap-3 transition-all snap-start cursor-pointer hover:shadow-md ${
                  activeTab === category.name
                    ? "border-brand-primary shadow-sm shadow-brand-primary/10 ring-2 ring-brand-primary/10"
                    : "border-slate-100"
                }`}
              >
                <div className="h-16 w-16 sm:h-20 sm:w-20 rounded-full overflow-hidden border-2 border-slate-100 shadow-inner">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover"
                  />
                </div>
                <span className="font-bold text-[10px] sm:text-xs text-slate-700 leading-tight">
                  {category.name}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 4. Category Tabs & Products Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Main Tabs Navigation Bar */}
          <div className="border-b border-slate-200 flex flex-wrap gap-1 mb-8 overflow-x-auto scrollbar-none">
            {categoriesList.map((category) => (
              <button
                key={category.name}
                onClick={() => handleTabChange(category.name)}
                className={`px-5 py-3 font-bold text-xs sm:text-sm whitespace-nowrap transition-all border-b-2 -mb-[2px] ${
                  activeTab === category.name
                    ? "border-brand-primary text-brand-primary font-black"
                    : "border-transparent text-slate-500 hover:text-slate-700"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>

          {/* Content Block Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
            {/* Sidebar: Subcategories menu */}
            <div className="bg-white border border-slate-100 p-5 rounded-3xl shadow-sm space-y-4 lg:sticky lg:top-24">
              <div>
                <h3 className="font-black text-slate-800 text-base">
                  {activeTab}
                </h3>
                <div className="h-1 w-12 bg-brand-primary rounded-full mt-2" />
              </div>

              <ul className="space-y-1 pt-2">
                <li>
                  <button
                    onClick={() => setSelectedSubcategory(null)}
                    className={`w-full text-left p-2.5 rounded-xl text-xs font-bold transition-all ${
                      selectedSubcategory === null
                        ? "bg-brand-primary text-white"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                    }`}
                  >
                    All Subcategories
                  </button>
                </li>
                {activeSubcategories.map((subcat) => (
                  <li key={subcat}>
                    <button
                      onClick={() => setSelectedSubcategory(subcat)}
                      className={`w-full text-left p-2.5 rounded-xl text-xs font-bold transition-all ${
                        selectedSubcategory === subcat
                          ? "bg-brand-primary text-white"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-800"
                      }`}
                    >
                      {subcat}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Products List container */}
            <div className="lg:col-span-3 space-y-6">
              {/* Heading card inside tab */}
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h2 className="font-black text-lg text-slate-800">
                  {selectedSubcategory || "Recent Products"}
                </h2>
                <Link
                  href={`/shop?category=${encodeURIComponent(activeTab)}`}
                  className="bg-brand-primary hover:bg-brand-dark text-white px-4 py-2 rounded-full font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 transition-colors shadow-sm cursor-pointer"
                >
                  View All
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>

              {/* Product Grid */}
              {filteredProducts.length === 0 ? (
                <div className="bg-white border border-slate-100 rounded-3xl p-12 text-center text-slate-400">
                  No products found in this selection.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                  {filteredProducts.map((product) => (
                    <div key={product.id}>
                      <ProductCard product={product} />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 5. Promotional Banners grid */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Banner 1 */}
          <div className="relative rounded-3xl overflow-hidden shadow-md h-56 bg-slate-700 flex items-center group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1569870499705-504209102861?w=600&auto=format&fit=crop&q=60"
              alt="Premium dates"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="relative z-20 p-8 max-w-xs text-white space-y-2">
              <span className="text-[10px] font-bold text-yellow-300 uppercase tracking-widest">
                New Arrivals
              </span>
              <h3 className="font-extrabold text-xl sm:text-2xl leading-tight">
                Imported Premium Dates
              </h3>
              <p className="text-xs text-white/80 line-clamp-2">
                Directly sourced Maryum, Ajwa and Medjool dates from Medina.
                Clean, fresh and delicious.
              </p>
              <div className="pt-2">
                <Link
                  href="/shop?category=Vegetables & Fruits&subcategory=Organic dates"
                  className="text-white hover:text-yellow-300 font-extrabold text-xs flex items-center gap-1 group"
                >
                  Order Dates
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>

          {/* Banner 2 */}
          <div className="relative rounded-3xl overflow-hidden shadow-md h-56 bg-slate-700 flex items-center group cursor-pointer">
            <div className="absolute inset-0 bg-gradient-to-r from-brand-dark/95 to-transparent z-10" />
            <img
              src="https://images.unsplash.com/photo-1589733901241-5e55cd297b74?w=600&auto=format&fit=crop&q=60"
              alt="Organic Cow Ghee"
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="relative z-20 p-8 max-w-xs text-white space-y-2">
              <span className="text-[10px] font-bold text-yellow-300 uppercase tracking-widest">
                Best Offers
              </span>
              <h3 className="font-extrabold text-xl sm:text-2xl leading-tight">
                Authentic Cow Ghee
              </h3>
              <p className="text-xs text-white/80 line-clamp-2">
                100% pure granular ghee. Rich traditional aroma. Get 15%
                discount on 1kg packages!
              </p>
              <div className="pt-2">
                <Link
                  href="/shop?category=Vegan Meat&subcategory=Ghee and Oil"
                  className="text-white hover:text-yellow-300 font-extrabold text-xs flex items-center gap-1 group"
                >
                  View Details
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* <Footer /> */}
      <MobileNavbar />
    </>
  );
}
