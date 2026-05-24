import React from 'react'
import { Phone, ChevronDown, Menu } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">

            <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center text-white text-3xl font-extrabold shadow-lg">
              B
            </div>

            <div>
              <h1 className="text-5xl lg:text-4xl font-bold tracking-tight">
                BA<span className="text-red-500">SON</span>
              </h1>

              <p className=" text-lg font-semibold text-gray-500 -mt-1">
                School ERP Platform
              </p>
            </div>

          </div>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center gap-5">

            {/* Phone */}
            <div className="flex items-center gap-3 bg-slate-100 px-5 py-3 rounded-2xl">

              <div className="w-10 h-10 rounded-xl bg-red-500 text-white flex items-center justify-center">
                <Phone size={18} />
              </div>

              <div>
                <p className=" text-sm text-gray-500 ">
                  Call Us
                </p>

                <p className="font-semibold text-gray-900">
                  +91 0101010101
                </p>
              </div>

            </div>

            {/* Navigation Links */}
            <div className="flex text-[16px] font-medium items-center gap-8 font-medium ">

              <a
                href="#"
                className="hover:text-red-500 transition flex items-center gap-1"
              >
                Features
                <ChevronDown size={16} />
              </a>

              <a
                href="#"
                className="hover:text-red-500 transition"
              >
                Modules
              </a>

              <a
                href="#"
                className="hover:text-red-500 transition"
              >
                Pricing
              </a>

              <a
                href="#"
                className="hover:text-red-500 transition"
              >
                Testimonials
              </a>

              <a
                href="#"
                className="hover:text-red-500 transition"
              >
                FAQ's
              </a>

            </div>

            {/* Button */}
            <button className="group relative overflow-hidden bg-gradient-to-r  from-red-500 to-red-600 hover:from-red-600 hover:to-orange-500 text-white font-semibold px-7 py-3 rounded-2xl shadow-xl transition-all duration-300">

              <span className="relative  z-10 flex items-center gap-2">
                Login ↗
              </span>

              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>

            </button>

          </div>

          {/* Mobile Menu */}
          <button className="lg:hidden w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center">
            <Menu size={24} />
          </button>

        </div>

      </div>
    </nav>
  );
}