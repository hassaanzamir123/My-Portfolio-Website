import React, { useEffect } from 'react';
import assets from '../assets/assets';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Projects = () => {

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const projects = [
    {
      name: "E-Commerce Website",
      description: "A modern eCommerce app built with React and Tailwind CSS.",
      image: assets.project1,
      live: "#",
      code: "#"
    },
    {
      name: "Portfolio Website",
      description: "Personal portfolio built using React and Tailwind CSS.",
      image: assets.project2,
      live: "#",
      code: "#"
    },
    {
      name: "Todo App",
      description: "A simple todo app with add, delete and mark complete features.",
      image: assets.project3,
      live: "#",
      code: "#"
    },
  ];

  return (
    <div id="projects" className="scroll-mt-20 bg-gray-900 py-16 px-5">

      <h1 
        className="text-3xl md:text-4xl font-bold text-center text-white mb-12"
        data-aos="fade-down"
      >
        My Projects
      </h1>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {projects.map((proj, index) => (
          <div 
            key={index} 
            className="bg-gray-800 rounded-xl p-4 hover:scale-105 transition-all duration-300 shadow-lg"
            data-aos="fade-up"
            data-aos-delay={index * 150} // stagger animation
          >
            <img src={proj.image} alt={proj.name} className="rounded-lg mb-4" />

            <h2 className="text-xl font-bold text-white">
              {proj.name}
            </h2>

            <p className="text-gray-300 text-sm mt-2">
              {proj.description}
            </p>

            <div className="flex gap-3 mt-4">
              <a href={proj.live} className="bg-blue-500 px-4 py-2 rounded text-white text-sm hover:bg-blue-600">
                Live
              </a>
              <a href={proj.code} className="border border-blue-500 px-4 py-2 rounded text-blue-500 text-sm hover:bg-blue-500 hover:text-white">
                Code
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Projects;