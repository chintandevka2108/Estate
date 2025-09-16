import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'motion/react'

const About = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 200 }}
            transition={{ duration: 1 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='flex flex-col items-center justify-center
    container mx-auto px-6 p-14 md:px-20 lg:px-32 py-20 w-full overflow-hidden' id='About'>
            <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About
                <span className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span></h1>
            <p className='text-gray-500 max-w-80 text-center mb-8'>Passionate About Properties,Dedicated to Your Vision</p>
            <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
                <img src={assets.brand_img} alt="" className='w-full sm:w-1/2 max-w-lg' />
                <div className='flex flex-col items-center md:items-start mt-10 text-gray-600'>
                    <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                        <div>
                            <p className='text-4xl font-medium text-gray-800'>10+</p>
                            <p>Years Of Excellence</p>
                        </div>
                        <div>
                            <p className='text-4xl font-medium text-gray-800'>12+</p>
                            <p>Projects Completed</p>
                        </div>
                        <div>
                            <p className='text-4xl font-medium text-gray-800'>20+</p>
                            <p>Mn. Sq. Ft. Delivered</p>
                        </div>
                        <div>
                            <p className='text-4xl font-medium text-gray-800'>25+</p>
                            <p>Ongoing Projects</p>
                        </div>

                    </div>
                    <p className='my-10 max-w-lg'>At [Your Company Name],
                        we are passionate about transforming dreams into reality.
                        With over a decade of experience in the real estate industry,
                        we have successfully completed numerous projects, delivering
                        exceptional value and quality to our clients. Our dedicated
                        team of professionals is committed to understanding your unique
                        vision and providing personalized solutions that exceed
                        expectations.Whether you're looking to buy, sell, or invest,
                        we are here to guide you every step of the way.
                        Join us on this exciting journey and let us help you find your
                        perfect home.</p>
                    <button className='bg-blue-600 text-white px-8 py-2 rounded'>Learn More</button>
                </div>
            </div>
        </motion.div>
    )
}

export default About