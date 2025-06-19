import React from 'react';
import footerimage from '../assets/images/footer.jpg'

const Footer = () => {
  return (
    <footer className="w-full relative text-white py-6 px-8 md:px-16 lg:px-24 overflow-hidden bg-cover bg-center opacity-60">
        <img 
          className="absolute top-0 left-0 w-full h-screen object-cover" 
          src={footerimage} 
          alt="background" 
        />
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 relative z-10">
        {/* Logo & Description */}
        <div className="flex-1 max-w-xs">
          <div className="flex items-center mb-4">
            <span className="text-3xl mr-2">🟡</span>
            <span className="font-bold text-xl">zynamisfoundation</span>
          </div>
          <p className="mb-6 text-sm">
            Empowering opportunities and impact-because every child deserves a chance to thrive.
          </p>
          <button className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold rounded-md px-6 py-2 transition-colors">
            DONATE
          </button>
        </div>
        {/* Contact */}
        <div className="flex-1 max-w-xs">
          <h4 className="font-semibold text-yellow-400 text-base mb-2">CONTACT</h4>
          <p className="mb-1">+000 723 456 789</p>
          <p className="mb-1">hello@zynamisfoundation.com</p>
        </div>
        {/* Privacy Policy */}
        <div className="flex-1 max-w-xs">
          <h4 className="font-semibold text-yellow-400 mb-2">PRIVACY POLICY</h4>
          <ul>
            <li className="mb-1"><a href="#" className="hover:underline">FAQs</a></li>
            <li><a href="#" className="hover:underline">Terms &amp; condition</a></li>
          </ul>
        </div>
      </div>
      {/* Divider */}
      <div className="border-t border-white border-opacity-60 mt-10"></div>
      {/* Copyright */}
      <div className="text-xs text-gray-900 mt-4">&copy; 2025 – ZYNAMIS FOUNDATION </div>
    </footer>
  );
};

export default Footer;
