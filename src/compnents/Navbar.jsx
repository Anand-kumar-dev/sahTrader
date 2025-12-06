import React, { useState } from "react";
import { Menu, X } from "lucide-react"; // icons for hamburger

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-[#121212]/90 backdrop-blur-lg shadow-lg z-50">
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo / Brand */}
        <h1 className="text-white text-3xl font-semibold tracking-wide">
         <div className="  flex flex-col items-center md:items-start">
      <span className="text-5xl hover:text-[#ffcc3f] transition">Sah</span>
      <span className="text-xl pl-1 text-[#ffcc3f] hover:text-white transition">
        Traders
      </span>
      </div>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10">
          {["Home", "Products", "About Us", "Contact"].map((item, i) => (
            <div
              key={i}
              className="text-xl text-white transition-all duration-300 hover:text-[#ffcc3f] hover:underline cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="text-white text-3xl md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-[#121212] px-6 pb-4 flex flex-col gap-5">
          {["Home", "Products", "About Us", "Contact"].map((item, i) => (
            <div
              key={i}
              className="text-xl text-white py-2 border-b border-gray-700 transition-all duration-300 hover:text-[#ffcc3f] hover:underline cursor-pointer"
            >
              {item}
            </div>
          ))}
        </div>
      )}
    </nav>
  );
}

export default Navbar;
