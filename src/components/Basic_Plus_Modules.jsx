import React from 'react'

export const Basic_Plus_Modules = () => {
  return (
    <div>

        {/* BASIC & PLUS SECTION*/}

<section className="py-24 bg-gradient-to-b from-slate-50 to-slate-100">
  <div className="max-w-7xl mx-auto px-6">

    {/* Heading */}
    <div className="text-center mb-16">
      <p className="text-red-500 font-semibold uppercase text-4xl lg:text-5xl tracking-widest mb-3">
        School ERP Modules
      </p>

      <h2 className="text-gray-900 text-4xl lg:text-5xl font-bold mb-5">
        Powerful Modules for Smart Schools
      </h2>

      <p className="text-gray-600 text-gray-600 leading-relaxed text-[22px] font-medium mx-auto">
        Manage admissions, attendance, fees, exams, transport,
        communication, and more from one powerful platform.
      </p>
    </div>

    {/* Main Grid */}
    <div className="grid lg:grid-cols-2 gap-10">

      {/* Basic Modules */}
      <div className="bg-white rounded-[32px] shadow-2xl p-10 border border-gray-100 hover:shadow-3xl transition-all duration-300">

        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 rounded-2xl bg-red-100 flex items-center justify-center text-3xl">
            📘
          </div>

          <div>
            <h3 className="text-3xl font-bold text-gray-900">
              Basic Modules
            </h3>

            <p className="text-gray-500 mt-1">
              Essential modules for daily school management
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          {[
            "Student Admission",
            "ID Card Generator",
            "Student Attendance",
            "Fees Management",
            "Transfer Certificate",
            "Courses and Batches",
            "Student Information",
            "Timetable",
            "Custom Import",
            "Character & Bonafide",
            "User Management",
            "Report Center",
            "Enquiry & Registration",
            "Custom Report",
            "News Management",
            "Exam & Results",
            "Hostel Management",
            "Disciplinary Actions",
            "Transportation Log",
            "Library & Resources",
          ].map((module, index) => (

            <div
              key={index}
              className="flex items-center gap-3 bg-slate-50 hover:bg-red-50 rounded-2xl px-4 py-4 transition duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-red-500 text-white flex items-center justify-center font-bold shadow-lg">
                ✓
              </div>

              <p className="font-medium text-gray-700">
                {module}
              </p>
            </div>

          ))}

        </div>
      </div>

      {/* Plus Modules */}
      <div className="bg-gradient-to-br from-gray-900 to-black text-white rounded-[32px] shadow-2xl p-10 hover:shadow-3xl transition-all duration-300">

        <div className="flex items-center gap-4 mb-10">
          <div className="w-16 h-16 rounded-2xl bg-yellow-400 flex items-center justify-center text-3xl">
            🚀
          </div>

          <div>
            <h3 className="text-3xl font-bold">
              Plus Modules
            </h3>

            <p className="text-gray-300 mt-1">
              Advanced integrations and premium features
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 gap-5">

          {[
            "Transport",
            "Custom Import",
            "Character & Bonafide",
            "Library",
            "Custom Report",
            "Whatsapp Integration",
            "Report Center",
            "Transfer Certificate",
            "User Feedback",
            "Biometric Integration",
            "Online Payment Gateway",
          ].map((module, index) => (

            <div
              key={index}
              className="flex items-center gap-3 bg-white/10 hover:bg-white/20 rounded-2xl px-4 py-4 transition duration-300 backdrop-blur-md"
            >
              <div className="w-10 h-10 rounded-xl bg-yellow-400 text-black flex items-center justify-center font-bold shadow-lg">
                ★
              </div>

              <p className="font-medium">
                {module}
              </p>
            </div>

          ))}

        </div>

      </div>

    </div>
  </div>
</section>

    </div>
  )
}
