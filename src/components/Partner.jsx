import React from "react";
// import Mastercard from "../assets/images/mastercard.png";
// import United Nations from "../assets/images/un.png";
// import KCB from "../assets/images/kcb.png";
// import Amref Health Africa from "../assets/images/amref.png";
// import Safaricom from " ../assets/images/saf.png";
// import World Bank from "../assets/"

const Partner = () => {
    // Sample partner logos - replace with actual partner image
    const partners = [
      { name: "Mastercard", logoUrl: "/mastercard.png" },
      { name: "United Nations", logoUrl: "/un.png" },
      { name: "KCB", logoUrl: "/kcb.png" },
      { name: "Amref Health Africa", logoUrl: "/amref.png" },
      { name: "Safaricom", logoUrl: "/saf.png" },
      { name: "World Bank", logoUrl: "/wb.png" },
      { name: "USAID", logoUrl: "/usaid.png" }
    ];
  
    return (
      <section className="py-16 bg-white relative">
        
        <div className="container mx-auto px-4">
          <h2 className="text-5xl font-bold text-center mb-16" style={{ fontFamily: 'serif' }}>OUR PARTNERS</h2>
          
          {/* Partner logos grid */}
          <div className="flex flex-wrap justify-center items-center gap-12 mb-16">
            {partners.map((partner, index) => (
              <div key={index} className="flex justify-center items-center h-20">
                <img 
                  src={partner.logoUrl} 
                  alt={`${partner.name} logo`} 
                  className="max-h-full max-w-full object-contain"
                />
              </div>
            ))}
          </div>
          
          {/* Become a partner button */}
          <div className="flex justify-center">
            <a 
              href="#become-partner" 
              className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold py-3 px-6 rounded-md inline-flex items-center"
            >
              Become a partner
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                width="20" 
                height="20" 
                viewBox="0 0 24 24" 
                fill="none" 
                stroke="currentColor" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                className="ml-2"
              >
                <path d="m9 18 6-6-6-6"></path>
              </svg>
            </a>
          </div>
        </div>
      </section>
    );
  };
  
  export default Partner;