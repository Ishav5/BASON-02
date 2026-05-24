import React from "react"
import CountUp from "react-countup"

export const Overview_Feature = () => {

   const featureData = [
    {
      title: "Student Management",
      icon: "🎓",
      color: "from-red-500 to-orange-400",
      features: [
        "Student admission and enrollment",
        "Attendance tracking",
        "LMS & ERP development",
        "Performance assessment",
        "Health records management",
      ],
    },

    {
      title: "Transport Management",
      icon: "🚌",
      color: "from-cyan-500 to-blue-500",
      features: [
        "Vehicle tracking system",
        "Route planning",
        "Driver management",
        "Transport fee collection",
        "GPS monitoring",
      ],
    },

    

    {
      title: "Fee & Finance Management",
      icon: "💳",
      color: "from-emerald-500 to-green-500",
      features: [
        "Online fee payment gateway",
        "Expense tracking",
        "Budgeting and reports",
        "Automated billing & invoicing",
        "Financial analytics",
      ],
    },

     {
      title: "Academic Management",
      icon: "📚",
      color: "from-pink-500 to-rose-500",
      features: [
        "Curriculum planning",
        "Exam and grading system",
        "Homework and assignments",
        "Performance assessment",
        "Report card generation",
      ],
    },

    {
      title: "Parent & Student Portal",
      icon: "👨‍👩‍👧",
      color: "from-indigo-500 to-blue-500",
      features: [
        "Access to grades and attendance",
        "Communication with teachers",
        "Online payments",
        "School event notifications",
      ],
    },

    {
      title: "Library Management",
      icon: "📖",
      color: "from-yellow-500 to-orange-500",
      features: [
        "Book cataloging",
        "Issuing & returning books",
        "Fine calculation",
        "Digital library access",
      ],
    },

    {
      title: "Communication System",
      icon: "📢",
      color: "from-green-500 to-emerald-500",
      features: [
        "SMS and email notifications",
        "Circular and announcement management",
        "Parent-teacher collaboration",
      ],
    },

    {
      title: "Hostel Management",
      icon: "🏨",
      color: "from-violet-500 to-purple-500",
      features: [
        "Room allotment",
        "Attendance tracking",
        "Meal planning",
        "Fee and dues tracking",
      ],
    },

    {
      title: "Staff & Teacher Management",
      icon: "👨‍🏫",
      color: "from-sky-500 to-cyan-500",
      features: [
        "Staff recruitment & onboarding",
        "Payroll & leave management",
        "Performance evaluation",
        "Scheduling & workload management",
      ],
    },

    {
      title: "Inventory & Asset Management",
      icon: "📦",
      color: "from-amber-500 to-yellow-500",
      features: [
        "Stock tracking",
        "Purchase and procurement",
        "Asset maintenance",
      ],
    },


  ];

  return (

    <section className="py-24 bg-gradient-to-b from-slate-100 via-slate-50 to-slate-200">

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center mb-20">

          <p className="text-red-500 uppercase tracking-[4px] mb-4 text-3xl lg:text-5xl">

            Overview Company

          </p>

          <h2 className="text-gray-900 leading-tight text-4xl lg:text-5xl font-bold">

            Features of Our
            <br />

            School Management Software

          </h2>

          <p className="max-w-3xl mx-auto mt-8 text-gray-600 leading-relaxed text-[20px] font-medium">

            Bason school management software provides a wide range of
            powerful features to automate and simplify school operations.

          </p>

        </div>

        {/* Cards */}
        <div className="grid   md:grid-cols-2 xl:grid-cols-3 gap-10">

          {featureData.map((card, index) => (

            <div
              key={index}
              className="group relative cursor-pointer overflow-hidden bg-white rounded-[32px] p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-500 border border-gray-100"
            >

              {/* Gradient Hover */}
              <div className={`absolute inset-0 bg-gradient-to-r ${card.color} opacity-0 group-hover:opacity-10 transition duration-500`} />

              {/* Icon */}
              <div className={`w-20 h-20 rounded-3xl bg-gradient-to-r ${card.color} flex items-center justify-center text-4xl shadow-2xl mb-8`}>

                {card.icon}

              </div>

              {/* Title */}
              <h3 className="text-3xl font-bold text-gray-900 mb-6 leading-snug">

                {card.title}

              </h3>

              {/* Divider */}
              <div className="w-full h-[2px] bg-gradient-to-r from-gray-200 to-transparent mb-6"></div>

              {/* Features */}
              <div className="space-y-5 ">

                {card.features.map((item, i) => (

                  <div
                    key={i}
                    className="flex items-start gap-4"
                  >

                    <div className={`min-w-[38px] h-[38px] rounded-xl bg-gradient-to-r ${card.color} text-white flex items-center justify-center font-bold shadow-lg`}>

                      ✓

                    </div>

                    <p className="text-gray-600 leading-relaxed text-[16px] font-medium text-[16px] font-medium">

                      {item}

                    </p>

                  </div>

                ))}

              </div>

              {/* Background Blur */}
              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-gradient-to-r from-red-200/20 to-orange-200/20 rounded-full blur-3xl group-hover:scale-150 transition duration-700"></div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}