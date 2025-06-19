import React from 'react';


const ThemeCard = ({ title, description, position, imageUrl }) => {
  return (
    <div className="relative w-full rounded-lg overflow-hidden h-64 shadow-lg">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${imageUrl})` }}
      ></div>

      <div className="absolute inset-0 bg-opacity-30"></div>

      <div className={`absolute inset-0 p-6 flex flex-col ${position === 'top' ? 'justify-start' : 'justify-end'}`}>
        <h3 className="text-3xl font-bold text-white mb-2">{title}</h3>
        {description && description.trim() !== "" && (
          <p className="text-white text-sm">{description}</p>
        )}
      </div>

      <div className="absolute top-4 right-4">
        <button className="bg-white bg-opacity-90 rounded-full p-2 shadow-md hover:bg-opacity-100 transition-all">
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
            className="text-gray-800"
          >
            <path d="M5 12h14" />
            <path d="M12 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default ThemeCard;
