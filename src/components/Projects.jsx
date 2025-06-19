import React from "react";

const projects = [
    {
      date: 'March 22, 2025',
      title: 'Beyond the Classroom: Mentorship that transforms young lives',
      image: '../assets/images/boo6.jpg',
      shadowColor: 'bg-yellow-400',
    },
    {
      date: 'March 22, 2025',
      title: 'Beyond the Classroom: Mentorship that transforms young lives',
      image: '../assets/images/boo7.jpg',
      shadowColor: 'bg-orange-400',
    },
    {
      date: 'March 22, 2025',
      title: 'Beyond the Classroom: Mentorship that transforms young lives',
      image: '../assets/images/girl.jpg',
      shadowColor: 'bg-green-500',
    },
  ];
  
  const Projects = () => {
    return (
      <section className="bg-white py-12 px-4 md:px-20">
        <h2 className="text-center text-3xl md:text-4xl font-bold text-yellow-500 mb-10">OUR PROJECTS</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="relative group">
              <div className={`absolute bottom-0 left-2 w-full h-full rounded-xl ${project.shadowColor} z-0 transition-transform group-hover:translate-y-1`} />
              <div className="relative bg-black rounded-xl overflow-hidden z-10 shadow-lg">
                <img src={project.image} alt={project.title} className="w-full h-60 object-cover opacity-90" />
                <div className="absolute inset-0 bg-opacity-30 p-4 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <span className="text-white text-sm">{project.date}</span>
                    <button className="text-white bg-white/20 rounded-full w-6 h-6 flex items-center justify-center hover:bg-white/40">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        className="w-4 h-4 text-red-300"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21C12 21 7 13 4 9.5C2.5 7.5 3.5 4 7 4C9 4 10 5.5 12 7.5C14 5.5 15 4 17 4C20.5 4 21.5 7.5 20 9.5C17 13 12 21 12 21Z" />
                      </svg>
                    </button>
                  </div>
                  <h3 className="text-white text-md font-medium mt-auto">
                    {project.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>
  
        {/* Read More Button */}
        <div className="text-center mt-12">
          <button className="bg-yellow-400 text-black font-bold py-2 px-6 rounded hover:bg-yellow-500 transition">
            READ MORE ↗
          </button>
        </div>
      </section>
    );
  };
  
  export default Projects;