import React from 'react';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-8 bg-[#0f172a] border-t border-gray-800">
      <div className="container mx-auto px-6 md:px-12 flex flex-col items-center">
        <div className="flex gap-6 mb-6 md:hidden">
          <a href="https://github.com/kashyapkush52" className="text-gray-400 hover:text-primary transition-colors">
            <FaGithub size={24} />
          </a>
          <a href="https://www.linkedin.com/in/kush-kumar52/" className="text-gray-400 hover:text-primary transition-colors">
            <FaLinkedin size={24} />
          </a>
          <a href="mailto:kushkrsharma100@gmail.com" className="text-gray-400 hover:text-primary transition-colors">
            <FaEnvelope size={24} />
          </a>
        </div>
        <div className="text-gray-500 font-mono text-sm text-center">
          <p>Designed & Built by Kush Kumar</p>
          <p className="mt-2 opacity-70">© {new Date().getFullYear()} All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
