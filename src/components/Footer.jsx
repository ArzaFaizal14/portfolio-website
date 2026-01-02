import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-6">
        <div className="text-center">
          <p className="text-lg mb-4">
            Made with ❤️ using React & Tailwind CSS
          </p>
          <p className="text-gray-400">
            © {currentYear} Your Name. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-4">
            Built with Vite | Deployed on Vercel/Netlify
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
