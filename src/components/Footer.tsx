"use client";

import { Heart, Mail, MapPin, Phone } from "lucide-react";

import Link from "next/link";
import React from "react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800">
      {/* Upper footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Info Column */}
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-brand-primary p-2 rounded-xl text-white">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-5 w-5"
              >
                <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 3.5 1 9.8a7 7 0 0 1-9 8.2z" />
                <path d="M9 22v-4H5v-4H1" />
              </svg>
            </div>
            <span className="font-extrabold text-xl text-white">
              Eco<span className="text-brand-primary">Mart</span>
            </span>
          </Link>
          <p className="text-xs leading-relaxed text-slate-400">
            EcoMart is the leading online grocery shopping platform in
            Bangladesh, committed to providing 100% organic, fresh, and
            chemical-free fruits, vegetables, seafood, and groceries delivered
            right to your doorstep.
          </p>
          {/* Social icons */}
          <div className="flex items-center gap-3 pt-2">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-800 hover:bg-brand-primary text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <span
                className="block h-4 w-4 rounded-full bg-slate-400/20"
                aria-hidden
              />
              <span className="sr-only">Facebook</span>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-800 hover:bg-brand-primary text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <span
                className="block h-4 w-4 rounded-full bg-slate-400/20"
                aria-hidden
              />
              <span className="sr-only">Instagram</span>
            </a>
            <a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 bg-slate-800 hover:bg-brand-primary text-slate-400 hover:text-white rounded-lg transition-colors"
            >
              <span
                className="block h-4 w-4 rounded-full bg-slate-400/20"
                aria-hidden
              />
              <span className="sr-only">Youtube</span>
            </a>
          </div>
        </div>

        {/* Categories Column */}
        <div>
          <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
            Shop Categories
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <Link
                href="/shop?category=Vegetables & Fruits"
                className="hover:text-brand-primary transition-colors"
              >
                Vegetables & Fruits
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=Vegan Meat"
                className="hover:text-brand-primary transition-colors"
              >
                Vegan Meat & Spices
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=SeaFood"
                className="hover:text-brand-primary transition-colors"
              >
                Fresh Fish & Meat
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=Dairy"
                className="hover:text-brand-primary transition-colors"
              >
                Dairy & Eggs
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=Bakery"
                className="hover:text-brand-primary transition-colors"
              >
                Bakery & Snacks
              </Link>
            </li>
            <li>
              <Link
                href="/shop?category=Beverages"
                className="hover:text-brand-primary transition-colors"
              >
                Beverages & Juices
              </Link>
            </li>
          </ul>
        </div>

        {/* Customer Support Column */}
        <div>
          <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
            Customer Support
          </h3>
          <ul className="space-y-2 text-xs">
            <li>
              <Link
                href="/track-order"
                className="hover:text-brand-primary transition-colors"
              >
                Track Your Order
              </Link>
            </li>
            <li>
              <Link
                href="/my-account"
                className="hover:text-brand-primary transition-colors"
              >
                My Account
              </Link>
            </li>
            <li>
              <Link
                href="/faq"
                className="hover:text-brand-primary transition-colors"
              >
                Frequently Asked Questions (FAQ)
              </Link>
            </li>
            <li>
              <Link
                href="/terms"
                className="hover:text-brand-primary transition-colors"
              >
                Terms & Conditions
              </Link>
            </li>
            <li>
              <Link
                href="/privacy"
                className="hover:text-brand-primary transition-colors"
              >
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link
                href="/refund-policy"
                className="hover:text-brand-primary transition-colors"
              >
                Return & Refund Policy
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info Column */}
        <div>
          <h3 className="text-white font-bold text-sm tracking-wider uppercase mb-4">
            Store Location
          </h3>
          <ul className="space-y-3 text-xs">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4.5 w-4.5 text-brand-primary flex-shrink-0 mt-0.5" />
              <span>House 12, Road 5, Dhanmondi, Dhaka - 1209, Bangladesh</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4.5 w-4.5 text-brand-primary flex-shrink-0" />
              <span>+880 1700-000000, +880 1800-000000</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4.5 w-4.5 text-brand-primary flex-shrink-0" />
              <span className="truncate">support@ecomart.borbila.net</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Payment partners & copyright bar */}
      <div className="bg-slate-950 border-t border-slate-900 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center md:text-left flex items-center justify-center gap-1">
            © {new Date().getFullYear()} EcoMart. Made with{" "}
            <Heart className="h-3 w-3 text-red-500 fill-current" /> in
            Bangladesh. All Rights Reserved.
          </p>

          {/* Faux Payment badges */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            <span className="bg-slate-800 text-[10px] font-bold text-slate-300 px-2.5 py-1 rounded border border-slate-700">
              bKash
            </span>
            <span className="bg-slate-800 text-[10px] font-bold text-slate-300 px-2.5 py-1 rounded border border-slate-700">
              Nagad
            </span>
            <span className="bg-slate-800 text-[10px] font-bold text-slate-300 px-2.5 py-1 rounded border border-slate-700">
              Visa
            </span>
            <span className="bg-slate-800 text-[10px] font-bold text-slate-300 px-2.5 py-1 rounded border border-slate-700">
              MasterCard
            </span>
            <span className="bg-slate-800 text-[10px] font-bold text-slate-300 px-2.5 py-1 rounded border border-slate-700">
              Cash On Delivery
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
