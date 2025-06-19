import React from 'react';
import Photo from '../assets/images/Photo.png'; 

function Hero () {
  return (
    <div className="w-full h-screen relative">
      <img 
        className="absolute top-0 left-0 w-full h-screen object-cover opacity-80" 
        src={Photo} 
        alt="Hero background" 
      />
      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-screen bg-black/20 text-left" />
      {/* Hero Content */}
      <div className="container mx-auto px-6 py-4 h-full flex items-center">
        <div className="absolute top-0 w-full h-full flex flex-col justify-center">
          <div className="md:right-[50%] max-w-[1100px] m-auto relative p-4 flex flex-col text-white">
            <h1 className= "font-uppercase sm:text-lg md:text-7xl drop-shadow-2xl mb-4 font-bold text-left lg:text-8xl xl:text-8xl">
              ZYNAMIS<br/>FOUNDATION
            </h1>
            <p className="prose prose-invert max-w-[400px] text-left drop-shadow-2xl py-2 xl:text-2xl">
              Dedicated to uplifting underserved communities by providing children with access to education, sports, and mentorship. Through impactful initiatives, we create opportunities that inspire hope and drive lasting change.
              </p>
            <span className="text-white mr-2 text-left">[ SCROLL TO VIEW MORE ]</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
