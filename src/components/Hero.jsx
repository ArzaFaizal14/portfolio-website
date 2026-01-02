import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center pt-16">
      <div className="container mx-auto px-6 text-center">
        <div className="w-48 h-48 mx-auto rounded-full overflow-hidden mb-8 border-4 border-white shadow-lg">
          <img
            src="https://via.placeholder.com/300"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        <h1 className="text-5xl font-bold text-gray-800 mb-4">
          Nama Lengkap Anda
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">
          Seorang passionate developer yang sedang belajar React, Tailwind CSS,
          dan web development.
        </p>
      </div>
    </section>
  );
};

export default Hero;
