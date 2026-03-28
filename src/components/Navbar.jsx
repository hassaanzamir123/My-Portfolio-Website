// import React, { useState } from 'react'
// import { RiMenu3Fill } from "react-icons/ri";

// const Navbar = () => {
//     const[menuOpen , setMenuOpen] = useState(false)
//   return (
//     <>
//     <div>

    
//         <div className='flex mt-0  justify-between mx-auto max-w-7xl p-5 bg-gray-900 m-2'>
//             <div className='text-white'>
//                 code<span className='text-blue-500 font-semibold'>ByHassaan</span>
//             </div>
//             <div>
//  <ul className={`md:flex space-x-8 font-semibold text-white absolute md:static bg-gray-900 w-full left-0 md:w-auto transition-all duration-300
//           ${menuOpen ? "top-16 opacity-100 text-right " : "top-[-500px] opacity-0"} md:opacity-100 md:flex`}>
                         
       
//                     <li><a href="#home" className="hover:text-blue-500 transition-colors">Home</a></li>
//                     <li><a href="#about" className="hover:text-blue-500 transition-colors">About</a></li>
//                     <li><a href="#skills" className="hover:text-blue-500 transition-colors">Skills</a></li>
//                     <li><a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a></li>
//                     <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
//                 </ul>
               

 


//             </div>
//             <RiMenu3Fill onClick={()=> setMenuOpen(!menuOpen)} className='cursor-pointer text-white right-0 text-2xl font-bold md:hidden' />

//         </div>
//     </div>
//     </>
//   )
// }

// export default Navbar
import React, { useState } from 'react';
import { RiMenu3Fill } from "react-icons/ri";
import { AiOutlineClose } from "react-icons/ai";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <div className='relative'>
            {/* Navbar */}
            <div className='flex justify-between items-center max-w-7xl mx-auto p-5 bg-gray-900'>
                {/* Logo */}
                <div className='text-white text-xl font-semibold'>
                    code<span className='text-blue-500'>ByHassaan</span>
                </div>

                {/* Desktop Menu */}
                <ul className='hidden md:flex space-x-8 font-semibold text-white'>
                    <li><a href="#home" className="hover:text-blue-500 transition-colors">Home</a></li>
                    <li><a href="#about" className="hover:text-blue-500 transition-colors">About</a></li>
                    <li><a href="#skills" className="hover:text-blue-500 transition-colors">Skills</a></li>
                    <li><a href="#projects" className="hover:text-blue-500 transition-colors">Projects</a></li>
                    <li><a href="#contact" className="hover:text-blue-500 transition-colors">Contact</a></li>
                </ul>

                {/* Mobile Menu Icon */}
                <RiMenu3Fill 
                    onClick={() => setMenuOpen(true)} 
                    className='cursor-pointer text-white text-2xl md:hidden' 
                />
            </div>

            {/* Mobile Drawer */}
            <div className={`fixed top-0 right-0 h-full w-64 bg-gray-900 shadow-lg transform transition-transform duration-300
                ${menuOpen ? "translate-x-0" : "translate-x-full"} md:hidden z-50`}>

                {/* Close Icon */}
                <div className='flex justify-end p-5'>
                    <AiOutlineClose 
                        onClick={() => setMenuOpen(false)} 
                        className='text-white text-2xl cursor-pointer' 
                    />
                </div>

                {/* Links */}
                <ul className='flex flex-col gap-6 mt-10 ml-6 text-white text-lg font-semibold'>
                    <li className='hover:text-blue-500 '><a href="#home" onClick={() => setMenuOpen(false)}>Home</a></li>
                    <li className='hover:text-blue-500 '><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
                    <li className='hover:text-blue-500 '><a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a></li>
                    <li className='hover:text-blue-500 '><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
                    <li className='hover:text-blue-500 '><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
                </ul>
            </div>
        </div>
    );
};

export default Navbar;