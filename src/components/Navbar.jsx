import React from 'react';
import "../index.css";

const Navbar = () => {
  return (
    <nav className="bg-white h-16 shadow-md flex p-4 justify-between items-center">
      <div className="max-w-7xl mx-auto px-4 h-full flex items-center w-full">
        <div className="font-extrabold text-5xl">LOGO</div>
        <div className="flex-grow md:flex space-x-6 items-center justify-end">
          <a href="#our-story" className="text-gray-600 hover:text-gray-900">OUR STORY</a>
          <a href="#what-we-do" className="text-gray-600 hover:text-gray-900">WHAT WE DO</a>
          <a href="#contact-us" className="text-gray-600 hover:text-gray-900">CONTACT US</a>
          <button className="bg-yellow-500 text-white px-4 py-2 rounded-full hover:bg-grey-300">Donate</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;