// import React from 'react'
// import logo from "../assets/hero.png"
// import { NavLink } from 'react-router-dom'

// const Header = () => {
//   return (
//     <nav className='flex flex-row justify-between bg-blue-200  h-12 w-full p-4'>
//         <img src={logo} alt="logo" width="30px" height="30px"/>
//         <div className='flex flex-row gap-2'>
// <NavLink to="/">
//   {({ isActive }) => (
//     <span className={isActive ? "font-bold text-red-400" : "text-blue-600"}>Home</span>
//   )}
// </NavLink>
// <NavLink to="/about">
//   {({ isActive }) => (
//     <span className={isActive ? "font-bold text-red-400" : "text-blue-600"}>About Us</span>
//   )}
// </NavLink>
// <NavLink to="/products">
//   {({ isActive }) => (
//     <span className={isActive ? "font-bold text-red-400" : "text-blue-600"}>Products</span>
//   )}
// </NavLink>
// <NavLink to="/contact">
//   {({ isActive }) => (
//     <span className={isActive ? "font-bold text-red-400" : "text-blue-600"}>Contact</span>
//   )}
// </NavLink>
//         </div>
//     </nav>
//   )
// }

// export default Header


// import React from 'react';
import logo from "../assets/LOGO (2).png";
import { NavLink } from 'react-router-dom';

const Header = () => {
  return (
    <nav className="w-full bg-[#11161d] px-6 md:px-12 py-5 flex items-center justify-between border-b border-gray-800/40 sticky top-0 z-50">
      
      {/* Brand Logo & Title Group */}
      <div className="flex items-center gap-3 select-none">
        <div className="w-11 h-11 rounded-full border-2 border-[#ccff00] flex items-center justify-center overflow-hidden bg-[#161d26]">
          <img 
            src={logo} 
            alt="logo" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex flex-col">
          <span className="text-white font-black text-2xl tracking-wider leading-none">STAYFIT</span>
          <span className="text-gray-400 text-[8px] tracking-[0.25em] uppercase font-bold mt-1">Ultimate Gym Centre</span>
        </div>
      </div>

      {/* Center Nav Links Menu with Dynamic Active UI States */}
      <ul className="hidden lg:flex items-center gap-8 text-sm font-semibold tracking-wide">
        
        <li>
          <NavLink to="/">
            {({ isActive }) => (
              <span className={`relative py-1 transition-colors duration-200 cursor-pointer ${
                isActive ? "text-[#ccff00]" : "text-gray-300 hover:text-white"
              }`}>
                Home
                {isActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ccff00]"></span>}
              </span>
            )}
          </NavLink>
        </li>

        <li>
          <NavLink to="/about">
            {({ isActive }) => (
              <span className={`relative py-1 transition-colors duration-200 cursor-pointer ${
                isActive ? "text-[#ccff00]" : "text-gray-300 hover:text-white"
              }`}>
                About Us
                {isActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ccff00]"></span>}
              </span>
            )}
          </NavLink>
        </li>

        <li>
          <NavLink to="/services">
            {({ isActive }) => (
              <span className={`relative py-1 transition-colors duration-200 cursor-pointer ${
                isActive ? "text-[#ccff00]" : "text-gray-300 hover:text-white"
              }`}>
                Services
                {isActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ccff00]"></span>}
              </span>
            )}
          </NavLink>
        </li>

        <li className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1">
          Classes 
          <span className="text-[10px] text-gray-400 font-light">▼</span>
        </li>

        <li className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1">
          Trainers 
          <span className="text-[10px] text-gray-400 font-light">▼</span>
        </li>

        <li className="text-gray-300 hover:text-white transition-colors duration-200 cursor-pointer flex items-center gap-1">
          Blog 
          <span className="text-[10px] text-gray-400 font-light">▼</span>
        </li>

        <li>
          <NavLink to="/contact">
            {({ isActive }) => (
              <span className={`relative py-1 transition-colors duration-200 cursor-pointer ${
                isActive ? "text-[#ccff00]" : "text-gray-300 hover:text-white"
              }`}>
                Contact
                {isActive && <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#ccff00]"></span>}
              </span>
            )}
          </NavLink>
        </li>

      </ul>

      {/* Right Action Icons & CTA Button */}
      <div className="flex items-center gap-5">
        <button className="text-white hover:text-[#ccff00] transition text-lg p-1">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
          </svg>
        </button>
        <button className="text-white hover:text-[#ccff00] transition text-lg p-1 mr-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"/>
          </svg>
        </button>
        <button className="border-2 border-[#ccff00] text-white hover:bg-[#ccff00] hover:text-black transition-all duration-300 px-5 py-2.5 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
          <span className="bg-[#ccff00] text-black w-4 h-4 rounded-sm flex items-center justify-center text-[11px] font-black">+</span>
          Join Class Now
        </button>
      </div>

    </nav>
  );
};

export default Header;