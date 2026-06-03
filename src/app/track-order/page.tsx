"use client";

import { Suspense, useEffect, useMemo, useState } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { MobileNavbar } from "@/components/MobileNavbar";
import {
  AlertCircle,
  CheckCircle2,
  ClipboardList,
  RotateCcw,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import React from "react";

type OrderStatus = "Pending" | "Processing" | "Shipped" | "Delivered";

type OrderData = {
  orderId: string;
  customer?: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    area?: string;
    notes?: string;
  };
  items?: unknown[];
  subtotal?: number;
  shipping?: number;
  total?: number;
  status?: OrderStatus | string;
  date?: string;
};

const getProgress = (statusRaw?: string) => {
  const statuses: OrderStatus[] = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
  ];
  const s = (statusRaw || "").toString();
  const idx = statuses.findIndex((x) => x === s);
  const index = idx >= 0 ? idx : 0;
  return { status: statuses[index], index };
};

function safeParseOrders(raw: string | null): OrderData[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function TrackOrderContent() {
  const searchParams = useSearchParams();

  const initialOrderId = searchParams.get("orderId") || "";
  const initialEmail = searchParams.get("email") || "";

  const [orderId, setOrderId] = useState(initialOrderId);
  const [email, setEmail] = useState(initialEmail);

  const [orders, setOrders] = useState<OrderData[]>(() => {
    if (typeof window === "undefined") return [];
    return safeParseOrders(localStorage.getItem("ekomart-orders"));
  });

  // Optional re-sync on mount (keeps eslint happy by not setting state directly in effect body with sync parsing)
  useEffect(() => {
    // no-op: orders already loaded lazily; keep effect for future extensions
  }, []);

  const filtered = useMemo(() => {
    if (!orderId && !email) return [];

    return orders.filter((o) => {
      const matchesId = orderId ? o.orderId === orderId : true;
      const matchesEmail = email
        ? (o.customer?.email || "").toString().toLowerCase() ===
          email.toLowerCase()
        : true;
      return matchesId && matchesEmail;
    });
  }, [orders, orderId, email]);

  const foundOrder = filtered[0] ?? null;
  const { index } = getProgress(foundOrder?.status);

  const steps: { key: OrderStatus; label: string; icon: React.ReactNode }[] = [
    {
      key: "Pending",
      label: "Order Received",
      icon: <ClipboardList className="h-4 w-4" />,
    },
    {
      key: "Processing",
      label: "Confirming",
      icon: <RotateCcw className="h-4 w-4" />,
    },
    {
      key: "Shipped",
      label: "On the Way",
      icon: <Truck className="h-4 w-4" />,
    },
    {
      key: "Delivered",
      label: "Delivered",
      icon: <CheckCircle2 className="h-4 w-4" />,
    },
  ];

  return (
    <>
      <Header />
      <main className="flex-1 bg-slate-50/50 pb-16 md:pb-12">
        <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-2 mb-6">
            <h2 className="font-extrabold text-xl text-slate-800">
              Track Order
            </h2>
            <div className="h-1 w-10 bg-brand-primary rounded-full" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-4">
              <div>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                  Find your order
                </p>
                <h3 className="font-extrabold text-lg text-slate-800 mt-1">
                  Order ID & Email
                </h3>
                <p className="text-sm text-slate-400 mt-1">
                  Enter details to view delivery progress (stored locally on
                  this device).
                </p>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Order ID <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={orderId}
                    onChange={(e) => setOrderId(e.target.value)}
                    placeholder="e.g. EM-74921"
                    className="w-full mt-1 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-medium"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. name@example.com"
                    className="w-full mt-1 border border-slate-200 rounded-xl p-3 focus:outline-none focus:ring-1 focus:ring-brand-primary text-sm font-medium"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const parsed = safeParseOrders(
                      localStorage.getItem("ekomart-orders"),
                    );
                    setOrders(parsed);
                  }}
                  className="w-full bg-brand-primary hover:bg-brand-dark text-white p-4 rounded-2xl font-black text-sm transition-all shadow-md"
                >
                  Track Status
                </button>
              </div>

              {!foundOrder && (orderId || email) && (
                <div className="bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm text-slate-600">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-brand-primary mt-0.5" />
                    <div>
                      <p className="font-bold text-slate-800">
                        Order not found
                      </p>
                      <p className="text-slate-400 mt-1">
                        If you just placed an order, ensure you’re on the same
                        device/browser.
                      </p>
                      <div className="mt-3">
                        <Link
                          href="/shop"
                          className="text-brand-primary hover:text-brand-dark font-bold text-sm"
                        >
                          Return to Shop
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-slate-100 rounded-3xl p-6 shadow-sm space-y-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">
                      Delivery progress
                    </p>
                    <h3 className="font-extrabold text-xl text-slate-800">
                      {foundOrder ? foundOrder.orderId : "—"}
                    </h3>
                    {foundOrder?.date && (
                      <p className="text-xs text-slate-400 mt-1">
                        Placed on {foundOrder.date}
                      </p>
                    )}
                  </div>

                  {foundOrder?.status && (
                    <span className="bg-brand-primary/10 text-brand-dark font-black text-xs px-3 py-1 rounded-full">
                      {foundOrder.status}
                    </span>
                  )}
                </div>

                <ol className="space-y-4">
                  {steps.map((s, i) => {
                    const active = i <= index;
                    return (
                      <li key={s.key} className="flex items-start gap-3">
                        <div
                          className={`h-10 w-10 rounded-2xl flex items-center justify-center border transition-colors flex-shrink-0 ${
                            active
                              ? "bg-brand-primary text-white border-brand-primary"
                              : "bg-slate-50 text-slate-400 border-slate-100"
                          }`}
                        >
                          {s.icon}
                        </div>
                        <div className="min-w-0">
                          <p
                            className={`font-bold text-sm ${
                              active ? "text-slate-800" : "text-slate-400"
                            }`}
                          >
                            {s.label}
                          </p>
                          <p className="text-xs text-slate-400 mt-1">
                            {i < index
                              ? "Completed"
                              : i === index
                                ? "In progress"
                                : "Pending"}
                          </p>
                        </div>
                      </li>
                    );
                  })}
                </ol>

                <div className="pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <span className="text-slate-400 font-bold">Total</span>
                    <span className="font-extrabold text-brand-primary">
                      {foundOrder?.total ?? 0} ৳
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-4 text-xs mt-2">
                    <span className="text-slate-400 font-bold">Shipping</span>
                    <span className="font-bold text-slate-700">
                      {foundOrder?.shipping === 0
                        ? "Free"
                        : `${foundOrder?.shipping ?? 0} ৳`}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
      <MobileNavbar />
    </>
  );
}

export default function TrackOrderPage() {
  return (
    <Suspense fallback={null}>
      <TrackOrderContent />
    </Suspense>
  );
}
