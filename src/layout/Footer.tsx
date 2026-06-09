// import React from 'react'

// const Footer = () => {
//   return (
//     <div>Footer</div>
//   )
// }

// export default Footer

// import React from "react";
import logo from "../assets/LOGO (2).png";

const Footer = () => {
  return (
    <footer className="bg-[#0b0f14] border-t border-gray-900 pt-20 pb-8 px-8 md:px-16 lg:px-24 text-white">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 border-b border-gray-800/80 pb-16">
        {/* Col 1: Identity Profile Segment */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 select-none">
              <div className="w-11 h-11 rounded-full border-2 border-[#ccff00] flex items-center justify-center overflow-hidden bg-[#161d26]">
                <img
                  src={logo}
                  alt="logo"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-white font-black text-2xl tracking-wider leading-none">
                  STAYFIT
                </span>
                <span className="text-gray-400 text-[8px] tracking-[0.25em] uppercase font-bold mt-1">
                  Ultimate Gym Centre
                </span>
              </div>
            </div>
            <br></br>
            <p className="text-gray-400 text-xs md:text-sm leading-relaxed mb-6 max-w-xs">
              Push harder, go further. Your fitness journey starts today!
            </p>
          </div>

          {/* Flat Minimalist Email Registration input container */}
          <div className="flex items-center border-b border-gray-800 pb-2 max-w-[240px] group focus-within:border-gray-600 transition">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-transparent text-xs w-full focus:outline-none placeholder-gray-600 text-gray-300 font-medium tracking-wide"
            />
            <button className="text-gray-500 group-focus-within:text-[#ccff00] hover:text-white transition ml-2">
              ➔
            </button>
          </div>
        </div>

        {/* Col 2: Fast Contact parameters */}
        <div>
          <h4 className="font-black text-xs md:text-sm uppercase tracking-[0.2em] text-white mb-6">
            Contact Us
          </h4>
          <div className="space-y-4 text-xs md:text-sm font-semibold tracking-wide">
            <div className="flex items-center gap-3 text-gray-400 hover:text-[#ccff00] transition cursor-pointer">
              <span>📞</span>
              <span className="text-white font-black">+91 123 456 789</span>
            </div>
            <div className="flex items-center gap-3 text-gray-400 hover:text-[#ccff00] transition cursor-pointer">
              <span>✉️</span>
              <span className="text-gray-300 font-medium">
                stayfit@gmail.com
              </span>
            </div>
          </div>
        </div>

        {/* Col 3: Business Hours Parameters */}
        <div>
          <h4 className="font-black text-xs md:text-sm uppercase tracking-[0.2em] text-white mb-6">
            Our Gym Timing
          </h4>
          <div className="space-y-3.5 text-xs md:text-sm font-bold text-gray-400 tracking-wide">
            <div>
              <p className="text-white font-extrabold uppercase text-[11px] tracking-wider text-gray-500 mb-0.5">
                Weekdays
              </p>
              <p className="text-gray-300">Mon - Fri : 08:00 AM - 10:00 PM</p>
            </div>
            <div>
              <p className="text-white font-extrabold uppercase text-[11px] tracking-wider text-gray-500 mb-0.5">
                Weekends
              </p>
              <p className="text-gray-300">Sat - Sun : 08:00 AM - 09:00 PM</p>
            </div>
          </div>
        </div>

        {/* Col 4: Location Matrix and Social links handles */}
        <div>
          <h4 className="font-black text-xs md:text-sm uppercase tracking-[0.2em] text-white mb-6">
            Our Location
          </h4>
          <p className="text-xs md:text-sm text-gray-400 font-bold flex items-start gap-2.5 leading-relaxed max-w-xs mb-6">
            <span>📍</span>
            <span className="text-gray-300">
              123 STAYFIT STREET, TOKYO, JAPAN
            </span>
          </p>

          <h5 className="font-black text-[11px] uppercase tracking-[0.2em] text-gray-500 mb-3">
            Follow Us
          </h5>
          <div className="flex items-center gap-4 text-gray-400">
            {/* Custom SVG Icon vectors for social hooks */}
            <a href="#" className="hover:text-[#ccff00] transition-colors p-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.8z" />
              </svg>
            </a>
            <a href="#" className="hover:text-[#ccff00] transition-colors p-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
              </svg>
            </a>
            <a href="#" className="hover:text-[#ccff00] transition-colors p-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Sub-Footer Meta Layer */}
      <div className="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between text-xs font-semibold text-gray-600 tracking-wider">
        <p>Copyright © 2025 All Rights Reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
