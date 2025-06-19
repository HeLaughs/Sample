import React from "react";
import ThemeCard from "./ThemeCard";
import card1 from "../assets/images/card1.jpg";
import card2 from "../assets/images/card2.jpg";
import card3 from "../assets/images/card3.jpg";
import card4 from "../assets/images/card4.jpg";

const CardsList = () => {
  const themes = [
    {
      title: "Learn & Rise",
      description: "Dedicated to empowering youth through education, sports, and mentorship.",
      position: "bottom",
      imageUrl: card1,
    },
    {
      title: "Beyond Limits",
      description: "",
      position: "bottom",
      imageUrl: card2,
    },
    {
      title: "Future Makers",
      description: "",
      position: "bottom",
      imageUrl: card3,
    },
    {
      title: "Generational Impact",
      description: "",
      position: "bottom",
      imageUrl: card4,
    },
  ];

  return (
    <section className="py-6 bg-white relative">
      {/* Ribbon or decoration if needed */}
      
      <div className="container mx-auto px-4">
        <h2 className="text-5xl font-bold text-center text-yellow-500 mb-12">OUR CORE THEMES</h2>
       {/* cards container */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {themes.map((theme, index) => (
            <ThemeCard
              key={index}
              title={theme.title}
              description={theme.description}
              position={theme.position}
              imageUrl={theme.imageUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CardsList;
