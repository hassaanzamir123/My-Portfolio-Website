import React, { useEffect } from 'react';
import assets from '../assets/assets';
import AOS from 'aos';
import 'aos/dist/aos.css';

const About = () => {
  
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);
  
  return (
    <div id="about" className="py-16">
      
      <h1 
        className="text-3xl text-white font-semibold text-center mb-8" 
        data-aos="fade-down"
      >
        About Me
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 place-items-center gap-8 mx-4 md:mx-16">
        
        <div data-aos="fade-right">
          <img 
            src={assets.about_img} 
            alt="Hassaan" 
            className="rounded-full h-80 w-80 object-cover border-2 border-blue-500"
          />
        </div>
        
        <div data-aos="fade-left">
          <h2 className="text-blue-500 md:text-left text-center font-semibold text-xl mb-3">
            Frontend Developer
          </h2>
          <p className="text-white text-center md:text-left text-lg">
           
           I'm Muhammad Hassaan Zamir, an aspiring Full Stack Web Developer, currently focusing on building strong expertise in frontend development. 
          I enjoy creating modern and responsive web applications using React and Tailwind CSS.

          I have built projects like an eCommerce website where I worked on both design and functionality. 
          Currently, I'm a 11th-grade college student, continuously learning and improving my skills by building real-world projects.   </p>
        </div>
        
      </div>
      
    </div>
  )
}

export default About;