
import React from "react";

const timelineData = [
  { id: '01', title: 'LEARN & RISE', text: 'Every child deserves an education. We provide learning opportunities to unlock brighter futures.' },
  { id: '02', title: 'PLAY & GROW', text: 'Sports teach resilience, teamwork, and discipline—helping kids thrive beyond the game.' },
  { id: '03', title: 'STRONGER TOGETHER', text: 'Empowering communities with resources, healthcare, and sustainable opportunities.' },
  { id: '04', title: 'FUTURE MAKERS', text: 'Mentorship and life skills to shape confident, capable young leaders.' },
  { id: '05', title: 'IMPACT FOR GENERATIONS.', text: 'Creating sustainable programs that leave a lasting impact for generations.' },
  { id: '06', title: 'BEYOND LIMITS', text: 'Innovative solutions that break barriers and open doors to new possibilities.' },
];

const Timeline = () => {
  return (
    <div className="relative max-w-6xl mx-auto py-12 px-4">
      {/* Center vertical line */}
      <div className="absolute left-1/2 top-0 w-1 bg-orange-400 h-full transform -translate-x-1/2 z-0" />

      <div className="space-y-12 relative z-10">
        {timelineData.map((item, index) => {
          const isLeft = index % 2 === 0;
          return (
            <div key={item.id} className="flex flex-col md:flex-row items-center">
              {/* Left side content */}
              <div className={`w-full md:w-1/2 px-4 ${isLeft ? 'flex justify-end' : 'hidden md:block'}`}>
                {isLeft && (
                  <div className="bg-white shadow-md p-4 rounded-lg text-right max-w-md relative">
                    <h3 className="text-orange-600 font-bold text-lg">{item.title}</h3>
                    <p className="text-gray-700 mt-2">{item.text}</p>
                    <span className="absolute -right-3 top-2 bg-white border-2 border-orange-400 text-orange-500 font-bold w-6 h-6 rounded-full flex items-center justify-center text-sm">
                      {item.id}
                    </span>
                  </div>
                )}
              </div>

              {/* Right side content */}
              <div className={`w-full md:w-1/2 px-4 ${!isLeft ? 'flex justify-start' : 'hidden md:block'}`}>
                {!isLeft && (
                  <div className="bg-white shadow-md p-4 rounded-lg text-left max-w-md relative">
                    <h3 className="text-orange-600 font-bold text-lg">{item.title}</h3>
                    <p className="text-gray-700 mt-2">{item.text}</p>
                    <span className="absolute -left-3 top-2 bg-white border-2 border-orange-400 text-orange-500 font-bold w-6 h-6 rounded-full flex items-center justify-center text-sm">
                      {item.id}
                    </span>
                  </div>
                )}
              </div>

              {/* Mobile version (stacked center) */}
              <div className="md:hidden w-full px-4">
                <div className="bg-white shadow-md p-4 rounded-lg text-center relative">
                  <span className="absolute left-1/2 transform -translate-x-1/2 -top-3 bg-white border-2 border-orange-400 text-orange-500 font-bold w-6 h-6 rounded-full flex items-center justify-center text-sm">
                    {item.id}
                  </span>
                  <h3 className="text-orange-600 font-bold text-lg mt-4">{item.title}</h3>
                  <p className="text-gray-700 mt-2">{item.text}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
