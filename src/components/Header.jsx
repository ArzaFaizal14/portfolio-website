import React from "react";

const Header = () => {
  return (
    <nav className="fixed w-full bg-white/80 backdrop-blur-md z-50 shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800">Portfolio</h1>
          <div className="space-x-6">
            <a
              href="#about"
              className="text-gray-600 hover:text-blue-600 transition"
            >
              About
            </a>
            <a
              href="#skills"
              className="text-gray-600 hover:text-blue-600 transition"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-gray-600 hover:text-blue-600 transition"
            >
              Contact
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
