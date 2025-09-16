import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
  return (
    <div
      className="pt-10 px-4 md:px-10 lg:px-32 bg-gray-900 w-full overflow-hidden"
      id="Footer"
    >
      {/* Top Section */}
      <div
        className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10"
      >
        {/* Logo & Description */}
        <div>
          <img src={assets.logo_dark} alt="Logo" className="w-32 md:w-40" />
          <p className="text-gray-400 mt-4 text-sm md:text-base leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatibus eos accusantium,
            molestias distinctio molestiae optio earum eaque labore corporis sit ipsam non!
            Accusantium repellat error recusandae.
          </p>
        </div>

        {/* Company Links */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Company</h3>
          <ul className="flex flex-col gap-2 text-gray-400 text-sm md:text-base">
            <li><a href="#Header" className="hover:text-white">Home</a></li>
            <li><a href="#About" className="hover:text-white">About Us</a></li>
            <li><a href="#Contact" className="hover:text-white">Contact Us</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="text-white text-lg font-bold mb-4">Subscribe To Our Newsletter</h3>
          <p className="text-gray-400 mb-4 text-sm md:text-base max-w-xs">
            The latest news, articles, and resources sent to your inbox weekly.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 p-2 rounded bg-gray-800 text-gray-300 border border-gray-700 focus:outline-none text-sm md:text-base"
            />
            <button className="py-2 px-4 rounded bg-blue-500 hover:bg-blue-600 text-white text-sm md:text-base">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-700 py-4 mt-10 text-center text-gray-500 text-sm md:text-base">
        © 2025 Chintan Devka. All Rights Reserved.
      </div>
    </div>
  )
}

export default Footer
