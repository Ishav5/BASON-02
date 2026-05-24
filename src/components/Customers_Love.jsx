import React from 'react'
import { Star } from "lucide-react";

export const Customers_Love = () => {
   const testimonials = [
    {
      school: "Aryavraat Public School",
      role: "Principal",
      review:
        "Bason has completely transformed our school operations. Fee collection and attendance are now hassle-free.",
    },
    {
      school: "BK Public School",
      role: "Administrator",
      review:
        "Very easy to use and excellent support team. Parents love the mobile access.",
    },
    {
      school: "Bright Future Academy",
      role: "Director",
      review:
        "Best school ERP software at an affordable price. Highly recommended.",
    },
    {
      school: "Dev Vidya Public School",
      role: "Vice Principal",
      review:
        "Bason reduced our administrative workload by more than 60%. Admissions and exams are now fully digital.",
    },
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-slate-100 to-slate-200 overflow-hidden">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-red-500 font-semibold uppercase text-4xl lg:text-4xl tracking-widest mb-3">
            Client Testimonials
          </p>

          <h2 className="font-bold text-5xl lg:text-5xl text-gray-900 mt-5 mb-5">
            Our Customers Love Us ❤️
          </h2>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Schools across India trust our ERP platform to simplify
            administration and improve communication.
          </p>
        </div>

        {/* Sliding Cards */}
        <div className="relative overflow-hidden">

          <div className="flex gap-8 animate-slide">

            {[...testimonials, ...testimonials].map((item, index) => (

              <div
                key={index}
                className="min-w-[320px] bg-white rounded-[32px] p-8 shadow-xl border border-gray-100 hover:-translate-y-3 hover:shadow-2xl transition-all duration-300"
              >

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      size={18}
                      className="fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>

                {/* Review */}
                <p className="mb-8 text-gray-600 leading-relaxed text-[20px] font-medium">
                  {item.review}
                </p>

                {/* User */}
                <div className="flex items-center gap-4">

                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-r from-red-500 to-orange-400 text-white flex items-center justify-center font-bold text-xl shadow-lg">
                    {item.school.charAt(0)}
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 leading-snug">
                      {item.school}
                    </h3>

                    <p className="text-lg text-gray-500 mt-1">
                      {item.role}
                    </p>
                  </div>

                </div>
              </div>

            ))}

          </div>
        </div>
      </div>

      {/* Animation CSS */}
      <style jsx>{`
        .animate-slide {
          width: max-content;
          animation: scroll 25s linear infinite;
        }

        .animate-slide:hover {
          animation-play-state: paused;
        }

        @keyframes scroll {
          0% {
            transform: translateX(0);
          }

          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}