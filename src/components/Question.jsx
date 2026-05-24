"use client";

import { useState } from "react";
import { ChevronDown, Phone, Send } from "lucide-react";

export default function Question() {

  const faqs = [

    {
      question: "What is Bason?",
      answer:
        "Bason is a complete school management software designed to automate academic and administrative operations.",
    },

    {
      question: "Is Bason suitable for small schools?",
      answer:
        "Yes, Bason is suitable for schools of all sizes including small schools, colleges, and large institutions.",
    },

    {
      question: "Can parents access Bason?",
      answer:
        "Yes, parents can access attendance, homework, fees, notices, and reports through the parent portal.",
    },

    {
      question: "Is training provided?",
      answer:
        "Yes, complete onboarding and training are provided for staff and administrators.",
    },

    {
      question: "Is data secure?",
      answer:
        "Absolutely. Bason uses advanced security protocols, encryption, and regular backups.",
    },

    {
      question: "What modules are included in Bason?",
      answer:
        "Bason includes student management, staff management, attendance, fees, exams, results, communication, reports, and role-based access control.",
    },

    {
      question: "Does Bason support mobile devices?",
      answer:
        "Yes, Bason is mobile-friendly and supports access on smartphones, tablets, and desktops.",
    },

    {
      question: "Is online fee payment supported?",
      answer:
        "Yes, Bason supports online fee collection with payment gateway integration and automatic reconciliation.",
    },

    {
      question: "Can we customize Bason according to our school needs?",
      answer:
        "Yes, Bason can be customized based on school size, academic structure, and specific requirements.",
    },

    {
      question: "How long does implementation take?",
      answer:
        "Implementation usually takes 3-7 working days, depending on school size and migration.",
    },

  ];

  const [openIndex, setOpenIndex] = useState(0);

  return (

    <section className="bg-white py-20 overflow-x-hidden">

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">

        {/* Heading */}
        <p className="text-red-600 font-semibold text-4xl lg:text-5xl mb-3">
          FAQ's
        </p>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-black mb-16">

          Frequently asked question

        </h1>

        {/* Main Grid */}
        <div className="grid grid-cols-1  lg:grid-cols-3 gap-10">

          {/* LEFT FAQ */}
          <div className="lg:col-span-2 ">

            <div className="space-y-6">

              {faqs.map((faq, index) => (

                <div key={index}>

                  {/* Question */}
                  <button
                    onClick={() =>
                      setOpenIndex(openIndex === index ? null : index)
                    }
                    className={`
                      cursor-pointer
                      w-full
                      rounded-2xl
                      px-6
                      py-5
                      flex
                      items-center
                      justify-between
                      transition-all
                      duration-300

                      ${
                        openIndex === index
                          ? "bg-red-700 text-white"
                          : "bg-[#dfe5ef] text-black"
                      }
                    `}
                  >

                    <span className="text-xl font-bold text-left">

                      {faq.question}

                    </span>

                    <ChevronDown
                      size={26}
                      className={`
                        transition-transform
                        duration-300
                        ${
                          openIndex === index
                            ? "rotate-180 text-white"
                            : "text-red-600"
                        }
                      `}
                    />

                  </button>

                  {/* Answer */}
                  {openIndex === index && (

                    <div className="px-6 pt-5 pb-2">

                      <p className="text-lg text-gray-600 leading-relaxed text-[20px] font-medium max-w-4xl">

                        {faq.answer}

                      </p>

                    </div>

                  )}

                </div>

              ))}

            </div>

          </div>

          {/* RIGHT CONTACT CARD */}
          <div className="lg:ml-14 w-full">

            <div className="bg-[#dfe5ef] rounded-[40px] p-10 w-full mix-w-[320px] lg:ml-14 w-full">

              {/* Title */}
              <h2 className="text-4xl font-bold text-black leading-tight">

                You still have a questions

              </h2>

              {/* Description */}
              <p className="text-lgtext-gray-600 text-[22px] font-medium mt-6 leading-relaxed">

                Call us on number below or write us on Email..

              </p>

              {/* Phone Box */}
              <div
                className=" bg-white rounded-full cursor-pointer px-5 py-4 flex items-center gap-4 mt-6 w-full overflow-hidden">

                {/* Phone Icon */}
                <div className="bg-red-700 text-white p-3 rounded-full flex items-center justify-center shrink-0 ">

                <Phone size={20} />

                </div>

                {/* Phone Text */}
                <p className=" text-sm sm:text-base font-semibold text-black break-words " >

                Phone: +91-0101010101

                    </p>

             </div>
              {/* Email Box */}
              <div className="bg-white rounded-full cursor-pointer px-5 py-4 flex items-center gap-4 mt-6">

                <div className="bg-red-700 text-white p-3 rounded-full">

                  <Send size={20} />

                </div>

                <p className="text-lg font-semibold text-black break-all">

                  Email:business@Bason.com

                </p>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );
}