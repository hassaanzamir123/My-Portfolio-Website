import React, { useEffect } from 'react';
import assets from '../assets/assets';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Skill = () => {

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const skills = [
    { name: "HTML", icon: assets.html },
    { name: "CSS", icon: assets.css },
    { name: "Javascript", icon: assets.js },
    { name: "React JS", icon: assets.react },
    { name: "Node JS", icon: assets.nodejs },
    { name: "Express JS", icon: assets.expressjs },
    { name: "MongoDB", icon: assets.mongodb },
    { name: "Python", icon: assets.python },
    { name: "Tailwind CSS", icon: assets.tailwind },
    { name: "Figma", icon: assets.figma },
    { name: "Github", icon: assets.github },
  ];

  return (
    <div id='skills' className='scroll-mt-20 py-16'>
      <h1 
        className='text-3xl text-white text-center m-9 font-bold' 
        data-aos="fade-down"
      >
        My Skills
      </h1>

      <div className='grid md:grid-cols-4 grid-cols-2 gap-6 mx-6 place-items-center md:mx-10'>
        {skills.map((skill, index) => (
          <div 
            key={index} 
            className='group bg-cover w-40 md:w-55 h-40 cursor-pointer bg-gray-800 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/20 rounded-2xl p-5 flex flex-col items-center justify-center'
            data-aos="zoom-in"
            data-aos-delay={index * 100} // stagger animation
          >
            <img src={skill.icon} className='h-25' alt={skill.name} />
            <h1 className='text-white font-semibold text-xl text-center group-hover:font-bold group-hover:text-blue-500 group-hover:tracking-wide pt-3'>
              {skill.name}
            </h1>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Skill;