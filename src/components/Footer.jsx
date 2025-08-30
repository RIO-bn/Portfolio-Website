import React from "react";
import { FaReact } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 border-t border-gray-700 py-6 text-center text-gray-400 text-sm">
      <div className="flex items-center justify-center space-x-2">
        <span>© {new Date().getFullYear()} Rionaldho Limnardy. Built with</span>
        <FaReact className="text-blue-400 w-5 h-5 animate-spin-slow" />
        <span className="text-white font-semibold">React & Tailwind</span>
      </div>
    </footer>
  );
};

export default Footer;