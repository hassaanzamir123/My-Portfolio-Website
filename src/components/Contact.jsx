import React, { useState, useEffect, useRef } from 'react';
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import emailjs from "@emailjs/browser";

const Contact = () => {
  const [show, setShow] = useState(false);
  const form = useRef();

  useEffect(() => {
    setShow(true);
  }, []);

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_6wrrtir",   // EmailJS Service ID
        "template_yvuszlp",  // EmailJS Template ID
        form.current,
        "J-9vxueD-ZNrA3tCg"    // EmailJS Public Key
      )
      .then(
        (result) => {
          alert("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          alert("Error sending message, try again.");
        }
      );
  };

  return (
    <div id="contact" className="scroll-mt-20 bg-gray-900 py-16 px-5">

      {/* Heading */}
      <h1 
        className={`text-3xl md:text-4xl font-bold text-center text-white mb-10 transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
      >
        Contact Me
      </h1>

      {/* Form */}
      <div className={`max-w-3xl mx-auto bg-gray-800 p-8 rounded-2xl shadow-lg transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <form ref={form} onSubmit={sendEmail} className="flex flex-col gap-5">
          <input 
            type="text" 
            name="name"
            placeholder="Your Name"
            className="p-3 rounded-lg bg-gray-900 text-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <input 
            type="email" 
            name="email"
            placeholder="Your Email"
            className="p-3 rounded-lg bg-gray-900 text-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          <textarea 
            name="message"
            rows="5"
            placeholder="Your Message"
            className="p-3 rounded-lg bg-gray-900 text-gray-200 outline-none focus:ring-2 focus:ring-blue-500"
            required
          ></textarea>

          <button 
            type="submit"
            className="bg-blue-500 cursor-pointer text-white py-3 rounded-lg hover:bg-blue-700 transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Footer */}
      <footer  className={`bg-gray-900 cursor-pointer mt-5 text-gray-300 py-10 px-5 border-t border-gray-800 transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-xl font-bold text-white">
            code<span className="text-blue-500">ByHassaan</span>
          </div>

          <ul className="flex gap-6 text-sm">
            <li><a href="#home" className="hover:text-blue-500">Home</a></li>
            <li><a href="#about" className="hover:text-blue-500">About</a></li>
            <li><a href="#projects" className="hover:text-blue-500">Projects</a></li>
            <li><a href="#contact" className="hover:text-blue-500">Contact</a></li>
          </ul>

          <div className="flex gap-5 text-xl">
            <a href="https://github.com/hassaanzamir123" className="hover:text-blue-500 transition">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/hassaan-zamir-73bb6639b/" className="hover:text-blue-500 transition">
              <FaLinkedin />
            </a>
            <a href="#" className="hover:text-blue-500 transition">
              <FaInstagram />
            </a>
          </div>
        </div>

        <p className="text-center text-gray-400 mt-4">
          Built with ❤️ using React & Tailwind
        </p>

        <div className="text-center text-gray-500 text-sm mt-6">
          © 2026 codeByHassaan. All rights reserved.
        </div>
      </footer>

    </div>
  );
};

export default Contact;