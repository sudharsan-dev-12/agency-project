"use client";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";

const Navbar = () =>{
    
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Services", href: "#services" },
    { name: "Work", href: "#portfolio" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="w-full bg-white sticky top-0 z-50 h-20">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">

        <a href="#home" className="text-2xl font-bold text-gray-900">
          Innovation<span className="text-blue-600">Tech</span>
        </a>
        
        <div className="hidden md:flex items-center gap-8 text-gray-800">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-blue-600 transition font-bold text-[16px] "
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden md:flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-full hover:bg-blue-700 transition"
        >
          {`Let's Talk`}
          <ArrowUpRight size={18} />
        </a>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden text-gray-900"
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden border-t border-gray-100 px-6 py-5 bg-white">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-gray-600 hover:text-blue-600 transition"
              >
                {link.name}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setIsMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-full"
            >
              {`Let's Talk`}
              <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
      )}
    </nav>
    )
}

export default Navbar

