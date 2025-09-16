import React from 'react'
import Navbar from './Navbar'
import { motion } from "motion/react"

const Header = () => {
  return (
    <div
      className="relative min-h-screen w-full bg-cover bg-center overflow-hidden"
      style={{ backgroundImage: "url('./header_img.png')" }}
      id="Header"
    >
      {/* Navbar stays at top */}
      <Navbar />

      {/* Center content */}
      <motion.div 
       initial={{opacity: 0, y:100}}
       transition={{duration: 1.5}}
       whileInView={{opacity:1, y:0}}
       viewport={{once: true}}
      className="absolute inset-0 flex flex-col justify-center 
       items-center text-center text-white  px-6 md:px-20 lg:px-32">
        <h2 className="text-4xl sm:text-5xl md:text-[82px] font-bold mb-6 max-w-3xl leading-tight">
          Find Your Dream Home
        </h2>

        <div className="flex flex-wrap gap-6 mt-6 justify-center">
          <a
            href="#Projects"
            className="border border-white px-8 py-3 rounded hover:bg-white hover:text-black transition"
          >
            Projects
          </a>
          <a
            href="#Contact"
            className="bg-blue-500 border border-blue-500 px-8 py-3 rounded hover:bg-blue-600 transition"
          >
            Contact Us
          </a>
        </div>
      </motion.div>
    </div>
  )
}

export default Header
