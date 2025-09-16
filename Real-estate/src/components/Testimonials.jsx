import React from 'react'
import { assets, testimonialsData } from '../assets/assets'
import { motion } from 'motion/react'

const Testimonials = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}

      className="container mx-auto py-16 lg:px-32 w-full overflow-hidden" id="Testimonials">
      {/* Heading */}
      <h1 className="text-2xl sm:text-4xl font-bold mb-3 text-center">
        Customer{" "}
        <span className="underline underline-offset-4 decoration-2 font-light">
          Testimonials
        </span>
      </h1>
      <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">
        Real Stories From Those Who Found Home With Us
      </p>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonialsData.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white border border-light shadow-md rounded-2xl p-8 text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl"
          >
            {/* Avatar */}
            <img
              className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-red-100"
              src={testimonial.image}
              alt={testimonial.alt}
            />

            {/* Name & Title */}
            <h2 className="text-lg font-semibold text-gray-800">{testimonial.name}</h2>
            <p className="text-gray-500 text-sm mb-3">{testimonial.title}</p>

            {/* Rating */}
            <div className="flex justify-center gap-1 text-red-500 mb-4">
              {Array.from({ length: testimonial.rating }, (_, index) => (
                <img key={index} src={assets.star_icon} alt="star" className="w-5 h-5" />
              ))}
            </div>

            {/* Text */}
            <p className="text-gray-600 leading-relaxed text-sm">{testimonial.text}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}

export default Testimonials
