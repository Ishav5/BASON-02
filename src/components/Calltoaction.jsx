import React from 'react'

export const Calltoaction = () => {
  return (
    <div>

        {/* MANAGE SECTION */}


 <section className="relative bg-black overflow-hidden py-24 px-6 md:px-12 lg:px-20">
      {/* Background Glow */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-[#06B28B]/20 blur-3xl rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-600/20 blur-3xl rounded-full"></div>

      <div className="relative max-w-7xl mx-auto text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-white/10 border border-white/10 text-[#06B28B] px-5 py-2 rounded-full mb-8 backdrop-blur-md">
          <span className="w-2 h-2 rounded-full bg-[#06B28B] animate-pulse"></span>
          Smart School Management Software
        </div>

        {/* Heading */}
        <h1 className="text-white font-extrabold leading-tight text-4xl sm:text-5xl md:text-6xl lg:text-7xl max-w-5xl mx-auto">
          Manage Your School Operations
          <span className="block mt-2 text-[#06B28B]">
            On One Powerful Platform
          </span>
        </h1>

        {/* Sub Heading */}
        <p className="text-gray-300 text-[25px] max-w-3xl mx-auto mt-8 leading-8">
          Streamline admissions, attendance, fees, teachers, exams, and student
          management with our modern all-in-one school ERP software.
        </p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mt-20">
          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <h2 className="text-4xl font-bold text-[#06B28B]">500+</h2>
            <p className="text-gray-300 text-[23px] mt-2">Schools Trust Us</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <h2 className="text-4xl font-bold text-[#06B28B]">50K+</h2>
            <p className="text-gray-300 text-[23px] mt-2">Students Managed</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 backdrop-blur-md">
            <h2 className="text-4xl font-bold text-[#06B28B]">99.9%</h2>
            <p className="text-gray-300 text-[23px] mt-2">Secure & Reliable</p>
          </div>
        </div>
      </div>
    </section>

    </div>
  )
}
