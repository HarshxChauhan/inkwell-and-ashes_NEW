
import React from 'react';

const SocialIcon: React.FC<{ path: string }> = ({ path }) => (
  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d={path} />
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-black/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left space-y-4 md:space-y-0">
          <p className="text-sm text-gray-400">&copy; {new Date().getFullYear()} Inkwell & Ashes. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors duration-300">Instagram</a>
            <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors duration-300">Pinterest</a>
            <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors duration-300">TikTok</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
