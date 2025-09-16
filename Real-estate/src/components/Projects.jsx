import { assets, projectsData } from '../assets/assets'
import React, { useEffect, useState } from 'react'
import { motion } from 'motion/react'

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [cardsToShow, setCardsToShow] = useState(1)

  // Update cardsToShow based on window width
  useEffect(() => {
    const updateCardsToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardsToShow(3)
      } else if (window.innerWidth >= 768) {
        setCardsToShow(2)
      } else {
        setCardsToShow(1)
      }
    }

    updateCardsToShow()
    window.addEventListener('resize', updateCardsToShow)
    return () => window.removeEventListener('resize', updateCardsToShow)
  }, [])

  // Ensure currentIndex is valid when cardsToShow changes or projectsData length changes
  useEffect(() => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = Math.max(projectsData.length - cardsToShow, 0)
      return prevIndex > maxIndex ? maxIndex : prevIndex
    })
  }, [cardsToShow])

  // Next button handler
  const nextprojects = () => {
    setCurrentIndex((prevIndex) => {
      const maxIndex = Math.max(projectsData.length - cardsToShow, 0)
      let newIndex = prevIndex + cardsToShow
      if (newIndex > maxIndex) newIndex = maxIndex
      return newIndex
    })
  }

  // Previous button handler
  const preprojects = () => {
    setCurrentIndex((prevIndex) => {
      let newIndex = prevIndex - cardsToShow
      if (newIndex < 0) newIndex = 0
      return newIndex
    })
  }

  // Calculate width % per card and translateX %
  // The slider container width is (projectsData.length / cardsToShow) * 100%
  // Each card width is (100 / projectsData.length)%
  // translateX moves by (currentIndex * (100 / projectsData.length))%
  // But to move by cardsToShow cards, we multiply currentIndex by card width in %.

  // Actually, currentIndex is the index of the first visible card, so translateX = currentIndex * (100 / projectsData.length)%

  // This works because the flex container width is (projectsData.length / cardsToShow) * 100%
  // and each card width is (100 / projectsData.length)%

  return (
    <motion.div
      initial={{ opacity: 0, y: 100 }}
      transition={{ duration: 1.5 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}

      className="container mx-auto px-6 md:px-20 lg:px-32 py-4 w-full my-20 overflow-hidden"
      id="Projects"
    >
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">
        Projects <span className="font-light underline">Completed</span>
      </h1>
      <p className="text-center text-gray mb-8 max-w-80 mx-auto">
        Crafting Spaces, Building Legacies-Explore Our Portfolio
      </p>

      {/* Slider Buttons */}
      <div className="flex justify-end items-center mb-8">
        <button
          onClick={preprojects}
          className="p-3 bg-gray-200 rounded-full mr-4 disabled:opacity-50"
          aria-label="Previous Projects"
          disabled={currentIndex === 0}
        >
          <img src={assets.left_arrow} alt="Previous" />
        </button>
        <button
          onClick={nextprojects}
          className="p-3 bg-gray-200 rounded-full mr-2 disabled:opacity-50"
          aria-label="Next Projects"
          disabled={currentIndex >= projectsData.length - cardsToShow}
        >
          <img src={assets.right_arrow} alt="Next" />
        </button>
      </div>

      {/* Projects slider */}
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-in-out"
          style={{
            width: `${(projectsData.length * 100) / cardsToShow}%`,
            transform: `translateX(-${(currentIndex * 100) / projectsData.length}%)`,
          }}
        >
          {projectsData.map((project, index) => (
            <div
              key={index}
              className="relative px-3 mb-10"
              style={{ width: `${100 / projectsData.length}%` }}
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-64 md:h-72 lg:h-80 object-cover rounded-lg mb-10 shadow-md"
              />

              {/* Overlay card */}
              <div className="absolute bottom-5 left-0 right-0 flex justify-center">
                <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-md text-center rounded-lg">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {project.title}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    {project.price} <span>|</span> {project.location}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default Projects
