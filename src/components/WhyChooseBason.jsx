import React from 'react'

const features = [
    {
      title: "User-Friendly Interface",
      desc: "We create intuitive and feature-rich solutions that simplify school management and improve productivity.",
      icon: "💻",
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Cloud-Based Technology",
      desc: "Access your school data anytime, anywhere with our secure and scalable cloud infrastructure.",
      icon: "☁️",
      color: "bg-green-100 text-green-600",
    },
    {
      title: "Customization",
      desc: "Tailor the software to fit your school’s unique requirements and workflows.",
      icon: "⚙️",
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Secure & Reliable",
      desc: "Advanced encryption and security protocols keep your data protected and reliable.",
      icon: "🔒",
      color: "bg-red-100 text-red-600",
    },
    {
      title: "24/7 Support",
      desc: "Our dedicated support team is available around the clock to assist your institution.",
      icon: "📞",
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Scalability",
      desc: "Our software grows with your institution, supporting schools of all sizes efficiently.",
      icon: "📈",
      color: "bg-indigo-100 text-indigo-600",
    },
  ];

export const WhyChooseBason = () => {
  return (
    <>
  
    <section className="bg-gray-50 py-16 px-6 md:px-12  lg:px-20 ">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-14">
          <h1 className="text-gray-900 text-4xl lg:text-5xl font-bold">
            Why Choose <span className="text-red-600 text-4xl lg:text-5xl font-bold">BASON</span>
          </h1>

          <p className="mt-6 text-gray-600 max-w-4xl mx-auto leading-8 text-lg font-semibold">
            At Bason, we understand the unique challenges faced by schools and
            educational institutions. Our school management software is designed
            to provide a comprehensive solution that caters to every aspect of
            school administration.
          </p>
        </div>

        {/* Sub Heading */}
        <div className="mb-10">
          <h2 className="text-gray-900 text-center md:text-left text-4xl lg:text-5xl font-bold">
            Key Reasons to Choose Us
          </h2>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 p-8 border border-gray-100 hover:-translate-y-2"
            >
              {/* Icon */}
              <div
                className={`w-14 h-14 flex items-center justify-center rounded-full text-2xl mb-5 ${item.color}`}
              >
                {item.icon}
              </div>

              {/* Title */}
              <h3 className="text-gray-900 mb-3 text-2xl font-bold leading-snug">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed text-[16px] font-medium">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
    
    </>
  )
}
