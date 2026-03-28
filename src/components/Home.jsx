import React, { useState,useEffect } from 'react'
import Navbar from './Navbar'
import assets from '../assets/assets'

const Home = () => {
  const[show ,setShow] = useState(false)

  useEffect(() => {
    setShow(true)
  },[]);
  
  return (
    <>
    <Navbar />
    
    <div className='scroll-mt-20 bg-gray-900 mt-20 '>
        <div className=' grid md:grid-cols-2 items-center order-2 md:order-1 mt-30'>
            <div className={`text-center md:ml-22 transition-all duration-700 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}>
                 <span className='text-white text-3xl ml-20 font-bold'>Hi, I'm</span> <span className='text-blue-500 text-4xl font-bold'>Hassaan👋</span>
                 <p className='text-xl md:text-2xl text-white mt-6 ml-8 font-semibold '>Frontend Developer | Building modern & responsive web experiences</p>
                 <button className='bg-blue-500 cursor-pointer hover:bg-blue-700 hover:scale-105 text-white p-3 rounded-xl mt-5'>Contact me</button>
                
            </div>
            <div  className={`text-center order-first place-items-center sm:mb-7 md:order-2 transition-all duration-700 delay-200 ${show ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}>
                   <img src={assets.hero} className=' rounded-full h-70 ml-6' alt="" />
            
            </div>

        </div>
    </div>

    </>
  )
}

export default Home