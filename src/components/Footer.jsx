import React from 'react'

export const Footer = () => {
  return (
     <section className="bg-[#0B1220] text-white pt-20 pb-8 px-6 md:px-12 lg:px-24">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">

        {/* Logo & About */}
        <div>
          <h2 className="text-4xl font-extrabold ">
            <span className="text-red-500">Ba</span>son
          </h2>

          <p className="mt-6 text-gray-400  text-lg leading-relaxed text-[20px] font-medium">
            Complete school management software designed to simplify
            administration, communication, and learning.
          </p>

          {/* Contact */}
          <div className="mt-8 space-y-4">
            <p className="flex items-center gap-3  text-gray-300 hover:text-[#06B28B] transition-all duration-300 leading-relaxed text-[20px] font-medium">
              📧 Business@Microelectra.In
            </p>

            <p className="flex items-center text-[20px] font-medium gap-3 text-gray-300 hover:text-[#06B28B] transition-all duration-300">
              📞 +91-0101010101
            </p>

            <p className="flex items-center gap-3 text-[20px] font-medium text-gray-300 hover:text-[#06B28B] transition-all duration-300">
              ☎ +91-0101010101
            </p>
          </div>
        </div>

        {/* Resources */}
        <div>
          <h3 className="text-2xl font-bold mb-8 relative inline-block">
            Resources
            <span className="absolute left-0 -bottom-2 w-14 h-1 bg-[#06B28B] rounded-full"></span>
          </h3>

          <ul className="space-y-5 text-gray-400">
            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Home
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Privacy Policy
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                About Us
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Online Payment
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Partner Login
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Contact Us
              </a>
            </li>
          </ul>
        </div>

        {/* Socials */}
        <div>
          <h3 className="text-2xl font-bold mb-8 relative inline-block">
            Socials
            <span className="absolute left-0 -bottom-2 w-14 h-1 bg-[#06B28B] rounded-full"></span>
          </h3>

          <div className="space-y-5">

            <a
              href="#"
              className="flex items-center gap-4 text-gray-400 text-[20px]  hover:text-red-500 transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-red-500/20 transition-all duration-300">
                ▶
              </div>

              Youtube
            </a>

            <a
              href="#"
              className="flex items-center gap-4 text-gray-400  text-[20px] hover:text-blue-500 transition-all duration-300 group"
            >
              <div className="w-11 h-11 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-blue-500/20 transition-all duration-300">
                f
              </div>

              Facebook
            </a>

          </div>
        </div>

        {/* Other Services */}
        <div>
          <h3 className="text-2xl font-bold mb-8 relative inline-block">
            Other Services
            <span className="absolute left-0 -bottom-2 w-14 h-1 bg-[#06B28B] rounded-full"></span>
          </h3>

          <ul className="space-y-5 text-gray-400">
            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Parents Login
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Teachers Login
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Web Development
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Digital Marketing
              </a>
            </li>

            <li>
              <a href="#" className="hover:text-[#06B28B] text-[20px] transition-all duration-300">
                Payment Solution For Schools
              </a>
            </li>
          </ul>
        </div>

      </div>

      {/* Divider */}
      <div className="border-t border-white/40 mt-16 pt-8">

        {/* Bottom Footer */}
        <div className="max-w-7xl text-[20px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-gray-400">

          <p>
            © 2014-2026 Bason. All rights reserved.
          </p>

          <div className="flex items-center gap-6 flex-wrap justify-center">

            <a
              href="#"
              className="hover:text-[#06B28B] transition-all duration-300"
            >
              Privacy Policy
            </a>

            <a
              href="#"
              className="hover:text-[#06B28B] transition-all duration-300"
            >
              Data Delete
            </a>

            <a
              href="#top"
              className="bg-[#06B28B] hover:bg-[#059474] text-white px-5 py-2 rounded-full transition-all duration-300 shadow-lg"
            >
              Go To Top ↑
            </a>

          </div>
        </div>
      </div>
    </section>
  )
}
