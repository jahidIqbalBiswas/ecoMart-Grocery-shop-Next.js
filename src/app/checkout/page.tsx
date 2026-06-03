"use client";

export const dynamic = "force-dynamic";
export const fetchCache = "force-no-store";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileNavbar } from "@/components/MobileNavbar";
import { useCart } from "@/context/CartContext";
import {
  ArrowRight,
  ClipboardCheck,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import Link from "next/link";
import React, { Suspense, useState } from "react";

export default function Checkout() {
  return <CheckoutClient />;
}

function CheckoutClient() {
  const { cart, cartTotal, clearCart } = useCart();

  // Form State
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [area, setArea] = useState("dhaka-inside");
  const [notes, setNotes] = useState("");

  // Order success state
  const [placedOrder, setPlacedOrder] = useState<{
    orderId: string;
    customer: {
      name: string;
      phone: string;
      email: string;
      address: string;
      area: string;
      notes: string;
    };
    items: typeof cart;
    subtotal: number;
    shipping: number;
    total: number;
    status: string;
    date: string;
  } | null>(null);

  // Calculations
  const shippingCharge =
    cartTotal > 1000 ? 0 : area === "dhaka-inside" ? 60 : 120;
  const finalTotal = cartTotal + shippingCharge;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !address) {
      alert(
        "Please fill in all required billing details (Name, Phone, Address).",
      );
      return;
    }

    // Generate random Order ID (e.g. EM-74921)
    const orderId = `EM-${Math.floor(10000 + Math.random() * 90000)}`;

    const orderData = {
      orderId,
      customer: { name, phone, email, address, area, notes },
      items: cart,
      subtotal: cartTotal,
      shipping: shippingCharge,
      total: finalTotal,
      status: "Pending",
      date: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }),
    };

    // Save order to localStorage
    const existingOrdersStr = localStorage.getItem("ekomart-orders");
    const existingOrders = existingOrdersStr
      ? JSON.parse(existingOrdersStr)
      : [];
    existingOrders.push(orderData);
    localStorage.setItem("ekomart-orders", JSON.stringify(existingOrders));

    // Clear cart and show success view
    setPlacedOrder(orderData);
    clearCart();
  };

  if (placedOrder) {
    return (
      <>
        <Header />
        <main className="flex-1 bg-slate-50/50 py-12 flex items-center justify-center">
          <div className="bg-white border border-slate-100 rounded-3xl p-8 sm:p-12 max-w-xl w-full text-center shadow-xl space-y-6 animate-in fade-in zoom-in duration-300 mx-4">
            <div className="bg-brand-primary/10 text-brand-primary p-4 rounded-full w-20 h-20 flex items-center justify-center mx-auto shadow-inner">
              <ClipboardCheck className="h-10 w-10" />
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-bold text-brand-primary uppercase tracking-widest bg-brand-primary/10 px-3 py-1 rounded-full">
                Order Completed
              </span>
              <h2 className="font-extrabold text-2xl text-slate-800 pt-2">
                Thank You For Your Order!
              </h2>
              <p className="text-sm text-slate-400">
                Your order has been placed successfully. We will call you
                shortly to confirm your delivery details.
              </p>
            </div>

            {/* Order summary card */}
            <div className="bg-slate-50 rounded-2xl p-6 text-left border border-slate-100 space-y-3">
              <div className="flex justify-between border-b border-slate-200/60 pb-2.5">
                <span className="text-xs text-slate-400 font-bold">
                  Order ID
                </span>
                <span className="text-xs font-black text-slate-800">
                  {placedOrder.orderId}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200/60 pb-2.5">
                <span className="text-xs text-slate-400 font-bold">
                  Date Placed
                </span>
                <span className="text-xs font-black text-slate-800">
                  {placedOrder.date}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200/60 pb-2.5">
                <span className="text-xs text-slate-400 font-bold">
                  Shipping Address
                </span>
                <span className="text-xs font-black text-slate-800 line-clamp-1 max-w-[200px]">
                  {placedOrder.customer.address}
                </span>
              </div>
              <div className="flex justify-between pt-1">
                <span className="text-xs text-slate-400 font-bold">
                  Total Amount Paid
                </span>
                <span className="text-sm font-black text-brand-primary">
                  {placedOrder.total} ৳
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Link
                href={`/track-order?orderId=${placedOrder.orderId}&email=${encodeURIComponent(placedOrder.customer.email || "")}`}
                className="flex-1 bg-brand-primary hover:bg-brand-dark text-white p-3.5 rounded-2xl font-bold text-xs transition-colors shadow-md"
              >
                Track Order Status
              </Link>
              <Link
                href="/"
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 p-3.5 rounded-2xl font-bold text-xs transition-colors"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        </main>
        <Footer />
        <MobileNavbar />
      </>
    );
  }

  return (
    <>
      <Suspense fallback={null}>
        <Header />
      </Suspense>

      <main className="flex-1 bg-slate-50/50 pb-16 md:pb-12">
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="font-extrabold text-xl text-slate-800">Checkout</h2>
            <div className="h-1 w-10 bg-brand-primary rounded-full" />
          </div>

          {cart.length === 0 ? (
            <div className="bg-white border border-slate-100 rounded-3xl p-16 text-center space-y-6 flex flex-col items-center justify-center max-w-xl mx-auto shadow-sm">
              <div className="bg-slate-50 p-4 rounded-full text-slate-300">
                <ShoppingBag className="h-12 w-12" />
              </div>
              <div>
                <p className="font-bold text-slate-700 text-lg">
                  Your cart is currently empty
                </p>
                <p className="text-sm text-slate-400 mt-1">
                  You must add items to your cart before proceeding to checkout.
                </p>
              </div>
              <Link
                href="/shop"
                className="bg-brand-primary hover:bg-brand-dark text-white px-8 py-3 rounded-full font-bold text-sm transition-colors shadow-md"
              >
                Return to Shop
              </Link>
            </div>
          ) : (
            <form
              onSubmit={handlePlaceOrder}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              {/* Left Column: Billing Form */}
              <div className="lg:col-span-7 bg-white border border-slate-100 p-6 sm:p-8 rounded-3xl shadow-sm space-y-6">
                <div>
                  <h3 className="font-bold text-base text-slate-800">
                    Billing & Shipping Details
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Please provide your shipping information
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Full Name */}
                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Abul Kalam"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-medium"
                    />
                  </div>

                  {/* Phone Number */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. +88017XXXXXXXX"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-medium"
                    />
                  </div>

                  {/* Email Address */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Email Address (Optional)
                    </label>
                    <input
                      type="email"
                      placeholder="e.g. name@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-medium"
                    />
                  </div>

                  {/* Delivery Location / Area */}
                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Delivery Location Area
                    </label>
                    <select
                      value={area}
                      onChange={(e) => setArea(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-3 bg-white focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-bold text-slate-700"
                    >
                      <option value="dhaka-inside">
                        Inside Dhaka (Shipping Fee: 60 ৳)
                      </option>
                      <option value="dhaka-outside">
                        Outside Dhaka (Shipping Fee: 120 ৳)
                      </option>
                    </select>
                  </div>

                  {/* Full Address */}
                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Full Shipping Address{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      required
                      rows={3}
                      placeholder="House No, Road No, Area, City"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-medium resize-none"
                    />
                  </div>

                  {/* Order Notes */}
                  <div className="col-span-2 space-y-1.5">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                      Order Notes (Optional)
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Special instructions for the delivery rider"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="w-full border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-medium resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Right Column: Order Review & Placement */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                {/* Order review Card */}
                <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
                  <h3 className="font-bold text-slate-800 text-sm">
                    Review Your Order
                  </h3>
                  <div className="h-0.5 bg-slate-50" />

                  {/* Item rows */}
                  <div className="divide-y divide-slate-50 max-h-[220px] overflow-y-auto pr-1">
                    {cart.map((item) => (
                      <div
                        key={`${item.productId}-${item.variantId || "base"}`}
                        className="py-3 flex items-center justify-between text-xs gap-3"
                      >
                        <div className="min-w-0">
                          <p className="font-bold text-slate-800 truncate">
                            {item.title}
                          </p>
                          {item.variantName && (
                            <span className="text-[10px] text-brand-primary font-bold bg-brand-primary/10 px-1.5 py-0.2 rounded-full inline-block mt-0.5">
                              {item.variantName}
                            </span>
                          )}
                          <p className="text-slate-400 mt-0.5">
                            Quantity: {item.quantity}
                          </p>
                        </div>
                        <span className="font-extrabold text-slate-700 flex-shrink-0">
                          {item.price * item.quantity} ৳
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Totals */}
                  <div className="border-t border-slate-150 pt-4 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-bold">Subtotal</span>
                      <span className="font-bold text-slate-700">
                        {cartTotal} ৳
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400 font-bold">
                        Shipping Charge
                      </span>
                      <span className="font-bold text-slate-700">
                        {shippingCharge === 0 ? "Free" : `${shippingCharge} ৳`}
                      </span>
                    </div>
                    <div className="flex justify-between border-t border-slate-150 pt-3">
                      <span className="text-slate-800 font-black">
                        Total Cost
                      </span>
                      <span className="font-black text-lg text-brand-primary">
                        {finalTotal} ৳
                      </span>
                    </div>
                  </div>
                </div>

                {/* Payment & Security Card */}
                <div className="bg-white border border-slate-100 p-6 rounded-3xl shadow-sm space-y-4">
                  <h3 className="font-bold text-slate-800 text-sm">
                    Payment Method
                  </h3>

                  {/* Faux Cash On Delivery checkbox */}
                  <div className="bg-slate-50 border border-brand-primary/20 p-4 rounded-xl flex items-center gap-3">
                    <input
                      type="radio"
                      checked
                      readOnly
                      className="h-4 w-4 accent-brand-primary"
                    />
                    <div>
                      <h4 className="font-bold text-xs text-slate-800">
                        Cash On Delivery
                      </h4>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        Pay in cash when your grocery arrives
                      </p>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-brand-primary hover:bg-brand-dark text-white p-4 rounded-2xl font-black text-sm transition-all shadow-md hover:scale-[1.01] flex items-center justify-center gap-1.5 group"
                  >
                    Confirm Order
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <div className="flex items-center justify-center gap-1 text-[10px] text-slate-400 font-bold">
                    <ShieldCheck className="h-4 w-4 text-brand-primary" />
                    100% Safe and Secure Checkout
                  </div>
                </div>
              </div>
            </form>
          )}
        </section>
      </main>

      <Footer />
      <MobileNavbar />
    </>
  );
}
