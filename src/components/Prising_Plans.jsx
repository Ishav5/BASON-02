import React from 'react'

export const Prising_Plans = () => {
  return (
    <div>

        
{/* PRISING SCTION */}

<section className="py-24 bg-gradient-to-b from-slate-50 to-slate-100">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-16">
      <p className="text-red-500 text-4xl lg:text-5xl font-semibold uppercase tracking-widest leading-snug mb-3">
        Pricing Plans
      </p>

      <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-5">
        Choose the Perfect Plan
      </h2>

      <p className="max-w-2xl mx-auto text-gray-600 leading-relaxed text-[20px] font-medium">
        Flexible pricing plans tailored for schools of every size with
        powerful modules and premium support.
      </p>
    </div>

    {/* Pricing Cards */}
    <div className="grid md:grid-cols-2 lg:grid-cols-4  gap-8">

      {/* Standard */}
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 cursor-pointer cursor-pointer p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
        <h3 className="text-2xl font-bold text-indigo-600 mb-2">
          STANDARD
        </h3>

        <p className="text-5xl font-bold text-gray-900 mb-2 ">
          ₹15
        </p>

        <p className="text-gray-500 mb-8 text-2xl font-bold">
          Per Student / month
        </p>

        <ul className="space-y-4 mb-10">
          <li className="flex items-center gap-3 text-gray-700">
            ✅ Basic Module
          </li>

          <li className="flex items-center gap-3 text-red-900">
            ❌ Plus Module
          </li>

          <li className="flex items-center gap-3 text-red-900">
            ❌ Pro Module
          </li>

          <li className="flex items-center gap-3 text-red-900">
            ❌ Advance Features
          </li>
        </ul>

        <button className="w-full bg-indigo-600 hover:bg-indigo-700 cursor-pointer text-white py-3 rounded-2xl font-semibold shadow-lg">
          Contact Us
        </button>
      </div>

      {/* Premium */}
      <div className="bg-white rounded-3xl shadow-xl border-2 border-orange-400 cursor-pointer p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300 relative">

        <span className="absolute top-0 right-0 bg-orange-500 text-white px-4 py-1 rounded-bl-2xl rounded-tr-3xl text-sm font-semibold">
          Popular
        </span>

        <h3 className="text-2xl font-bold text-orange-500 mb-2">
          PREMIUM
        </h3>

        <p className="text-5xl font-bold text-gray-900 mb-2">
          ₹25
        </p>

        <p className="text-gray-500 mb-8 text-2xl font-bold">
          Per Student / month
        </p>

        <ul className="space-y-4 mb-10">
          <li className="flex items-center gap-3 text-gray-700">
            ✅ Basic Module
          </li>

          <li className="flex items-center gap-3 text-gray-700">
            ✅ Plus Module
          </li>

          <li className="flex items-center gap-3 text-red-900">
            ❌ Pro Module
          </li>

          <li className="flex items-center gap-3 text-red-900">
            ❌ Advance Features
          </li>
        </ul>

        <button className="w-full bg-orange-500 hover:bg-orange-600 text-white cursor-pointer py-3 rounded-2xl font-semibold shadow-lg">
          Contact Us
        </button>
      </div>

      {/* Ultimate */}
      <div className="bg-[#06B28B] text-white rounded-3xl shadow-2xl p-8 cursor-pointer hover:-translate-y-2 transition duration-300">

        <h3 className="text-2xl font-bold text-red-400 mb-2">
          ULTIMATE
        </h3>

        <p className="text-5xl font-bold mb-2">
          ₹40
        </p>

        <p className="text-gray-300 mb-8 text-2xl font-bold">
          Per Student / month
        </p>

        <ul className="space-y-4 mb-10">
          <li className="flex items-center gap-3">
            ✅ Basic Module
          </li>

          <li className="flex items-center gap-3">
            ✅ Plus Module
          </li>

          <li className="flex items-center gap-3">
            ✅ Pro Module
          </li>

          <li className="flex items-center gap-3 text-red-900">
            ❌ Advance Features
          </li>
        </ul>

        <button className="w-full bg-red-500 hover:bg-red-600 text-white py-3 cursor-pointer rounded-2xl font-semibold shadow-lg">
          Contact Us
        </button>
      </div>

      {/* Enterprise */}
      <div className="bg-[#1E3A8A] from-emerald-500 to-teal-600 text-white cursor-pointer rounded-3xl shadow-2xl p-8 hover:-translate-y-2 transition duration-300">

        <h3 className="text-2xl font-bold mb-2">
          ENTERPRISE
        </h3>

        <p className="text-5xl font-bold mb-2">
          ₹100
        </p>

        <p className="text-gray-300 mb-8 text-2xl font-bold">
          Per Student / month
        </p>

        <ul className="space-y-4 mb-10">
          <li className="flex items-center gap-3">
            ✅ Basic Module 
          </li>

          <li className="flex items-center gap-3">
            ✅ Plus Module
          </li>

          <li className="flex items-center gap-3">
            ✅ Pro Module
          </li>

          <li className="flex items-center gap-3">
            ✅ Advance Features
          </li>
        </ul>

        <button className="w-full bg-white text-emerald-600 hover:bg-gray-100 cursor-pointer py-3 rounded-2xl font-semibold shadow-lg">
          Contact Us
        </button>
      </div>

    </div>
  </div>
</section>

    </div>
  )
}
