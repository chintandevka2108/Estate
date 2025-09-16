import React from 'react'
import { motion } from 'motion/react';

const Contact = () => {
    const [result, setResult] = React.useState("");

    const onSubmit = async (event) => {
        event.preventDefault();
        setResult("Sending....");
        const formData = new FormData(event.target);

        formData.append("access_key", "9dbee341-accc-4df2-8bd0-cae992310cb0");

        const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (data.success) {
            setResult("");
            alert("Form Submitted Successfully");
            event.target.reset();
        } else {
            console.log("Error", data);
            alert("There was an error submitting the form");
            setResult("");
        }
    };



    return (
        <motion.div
            initial={{ opacity: 0, y: 100 }}
            transition={{ duration: 1.5 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center p-6 py-20 lg:px-32 w-full 
      overflow-hidden' id='Contact'>
            <h1 className="text-2xl sm:text-4xl font-bold mb-3 text-center">
                Contact{" "}
                <span className="underline underline-offset-4 decoration-2 font-light">
                    With Us
                </span>
            </h1>
            <p className="text-center text-gray-500 mb-14 max-w-xl mx-auto">
                We'd love to hear from you! Whether you're looking to buy, sell,
                or just have questions about the real estate market, our team is
                here to help. Reach out to us via phone, email, or visit our office.
                Let's make your real estate dreams a reality together!
            </p>
            <form onSubmit={onSubmit} className='max-w-2xl mx-auto text-gray-600 pt-8'>
                <div className='flex flex-wrap'>
                    <div className='w-full md:w-1/2 text-left '>
                        Your Name
                        <input className='w-full border border-gray-300 rounded py-3
                        px-4 mt-2' type="text" name='Name' placeholder='Your Name' rewquired />
                    </div>
                    <div className='w-full md:w-1/2 text-left md:pl-4'>
                        Your Email
                        <input className='w-full border border-gray-300 rounded py-3
                        px-4 mt-2' type="email" name='Email' placeholder='Your Email' rewquired />
                    </div>
                </div>
                <div className='my-6 text-left'>
                    Message
                    <textarea className='w-full border border-gray-300 rounded py-3
                        px-4 mt-2 h-48 resize-none'
                        name="Message" placeholder='Message' required></textarea>
                </div>
                <button className='bg-blue-600 text-white py-2 px-12 mb-10 
                 rounded'>{result ? result : "Send Message"}</button>
            </form>

        </motion.div>
    )
}

export default Contact