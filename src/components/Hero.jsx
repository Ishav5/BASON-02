import React from 'react'

export const Hero = () => {
  return (
    <>
{/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200 py-24">

  {/* Background Blur Effects */}
  <div className="absolute top-0 left-0 w-72 h-72 bg-red-400/20 rounded-full blur-3xl"></div>

  <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300/20 rounded-full blur-3xl"></div>

  <div className="max-w-[1700px] mx-auto px-6 lg:px-16 xl:px-14 relative z-10">

    <div className="grid lg:grid-cols-2 gap-16 items-center">

      {/* Left Content */}
      <div>

        {/* Badge */}
        <div className="inline-flex items-center gap-3 bg-white shadow-lg border border-red-100 px-5 py-3 rounded-full mb-8">

          <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>

          <p className="text-red-500 text-lg  font-semibold tracking-wide">
            Smart, Simple & Secure School Management
          </p>

        </div>

        {/* Heading */}
        <h1 className="text-5xl lg:text-6xl lg:text-7xl font-extrabold leading-tight text-gray-900">

          BakNode Autonomous
          <br />

          School Operating
          <br />

          Network{" "}

          <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">
            digital,
            efficient,
            paperless.
          </span>

        </h1>

        {/* Description */}
        <p className=" text-gray-600 leading-relaxed text-[20px] font-medium  mt-8 max-w-2xl">

          Bason is a powerful school management software designed to automate
          daily academic and administrative operations. Manage admissions,
          attendance, fees, exams, and communication from one secure platform.

        </p>

        {/* Features */}
        <div className="flex flex-wrap gap-6 mt-10">

          {[
            "Cloud Based",
            "Easy To Use",
            "Highly Secure",
          ].map((item, index) => (

            <div
              key={index}
              className="flex items-center gap-3 bg-white shadow-md px-5 py-4 rounded-2xl hover:shadow-xl transition duration-300"
            >

              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center text-green-600 font-bold">
                ✓
              </div>

              <span className="font-semibold text-gray-700">
                {item}
              </span>

            </div>

          ))}

        </div>

        {/* Buttons */}
        <div className="flex flex-wrap gap-5 mt-12">

          <button className="group relative overflow-hidden bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-orange-500 text-white font-semibold px-8 py-4 rounded-2xl shadow-2xl transition-all duration-300">

            <span className="relative z-10 flex items-center gap-2">
              Free Consultation ↗
            </span>

            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-300"></div>

          </button>

          <button className="bg-white hover:bg-gray-100 text-gray-900 font-semibold px-8 py-4 rounded-2xl shadow-lg border border-gray-200 transition duration-300">

            Watch Demo ▶

          </button>

        </div>

        {/* Small Stats */}
        <div className="flex flex-wrap gap-10 mt-14">

          <div>
            <h3 className="text-4xl font-extrabold text-gray-900">
              150+
            </h3>

            <p className="text-gray-500 mt-1">
              Schools
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-extrabold text-gray-900">
              120K+
            </h3>

            <p className="text-gray-500 mt-1">
              Students
            </p>
          </div>

          <div>
            <h3 className="text-4xl font-extrabold text-gray-900">
              99%
            </h3>

            <p className="text-gray-500 mt-1">
              Satisfaction
            </p>
          </div>

        </div>

      </div>

      {/* Right Image Section */}
      <div className="relative flex justify-center">

        {/* Glow */}
        <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-red-400/20 to-orange-300/20 rounded-full blur-3xl"></div>

        {/* Main Card */}
        <div className="relative bg-white/80 backdrop-blur-xl border border-white/50 rounded-[40px] shadow-2xl p-8 hover:scale-[1.02] transition duration-500">

          {/* Floating Cards */}
          <div className="absolute -top-5 -right-5 bg-white shadow-xl rounded-2xl px-5 py-4 flex items-center gap-3">

            <div className="w-12 h-12 rounded-xl bg-cyan-100 flex items-center justify-center text-cyan-600 text-xl">
              📊
            </div>

            <div>
              <p className="font-bold text-gray-900">
                Reports
              </p>

              <p className="text-gray-500 text-sm">
                55+ Analytics
              </p>
            </div>

          </div>

          <div className="absolute bottom-5 -left-5 bg-white shadow-xl rounded-2xl px-5 py-4 flex items-center gap-3">

            <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600 text-xl">
              ⚙
            </div>

            <div>
              <p className="font-bold text-gray-900">
                Modules
              </p>

              <p className="text-gray-500 text-sm">
                40+ Features
              </p>
            </div>

          </div>

          {/* Image */}
          <img
            src="/images/top.png"
            alt="School ERP"
            className="rounded-3xl shadow-xl"
          />

        </div>

      </div>

    </div>

  </div>
</section>
      </>

  )
}
