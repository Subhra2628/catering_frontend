
import React from "react";
import { motion } from "framer-motion";
import RatingForm from "./Rating";

const About = () => {
  return (
    <div className="bg-gradient-to-b from-yellow-50 via-orange-50 to-orange-100 min-h-screen font-sans">

      {/* Hero Section */}
      <div className="relative text-center py-24 bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 text-white shadow-xl overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4 drop-shadow-lg">
            About Us ✨
          </h1>
          <p className="text-xl md:text-2xl tracking-wide">
            We make your events delicious & memorable
          </p>
        </motion.div>
      </div>

      {/* About Content */}
      <div className="max-w-5xl mx-auto p-10 text-center">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <h2 className="text-3xl font-bold mb-6 text-orange-600">
            Who We Are
          </h2>
          <p className="text-gray-700 leading-relaxed text-lg md:text-xl">
            Abhinandan Caterers is a professional catering service dedicated to
            making your events unforgettable. We provide experienced staff,
            customized menus, and excellent service for weddings, parties, and
            corporate events.
          </p>
        </motion.div>
      </div>

      {/* Services Section */}
      <div className="max-w-6xl mx-auto p-10">
        <h2 className="text-4xl font-bold text-center mb-12 text-orange-700">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {[
            { title: "Wedding Catering", desc: "Delicious and customized menus for your special day.", color: "from-yellow-400 to-orange-500" },
            { title: "Birthday Catering", desc: "Fun and delicious food served for birthday celebrations.", color: "from-pink-400 to-red-500" },
            { title: "Special Events", desc: "Catering for parties, corporate events, and special occasions.", color: "from-purple-400 to-indigo-500" }
          ].map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              className="p-8 rounded-3xl bg-white shadow-2xl hover:-translate-y-2 hover:shadow-3xl transition duration-300"
            >
              <div className={`w-14 h-14 rounded-full bg-gradient-to-r ${service.color} mb-4`}></div>
              <h3 className="text-2xl font-bold mb-3 text-gray-800">
                {service.title}
              </h3>
              <p className="text-gray-600 text-lg">
                {service.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Contact Section */}
      <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-yellow-400 text-white text-center py-14 mt-12 shadow-inner">
        <h2 className="text-3xl font-bold mb-6 drop-shadow-md">Contact Us</h2>

        <p className="text-lg mb-3">
          📞 
          <a href="tel:+917001466810" className="hover:underline">
            +91 7001466810
          </a> ,
          <a href="tel:+917908838628" className="hover:underline">
            +917908838628
          </a>
        </p>

        <a
          href="https://wa.me/917001466810"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-white text-green-600 px-4 py-2 rounded-full font-semibold shadow hover:scale-105 transition"
        >
          <img src="/Wp.jpg" className="w-5 h-5 rounded-full" alt="WhatsApp" />
          Chat on WhatsApp
        </a>

        <p className="text-lg mt-4">
          📍 2 No Nutangram, Negun, Purba Bardhaman, West Bengal 713143
        </p>
      </div>

     
{/* Rating Section */}
<div className="max-w-3xl mx-auto mt-14 p-6 bg-white rounded-2xl shadow-xl">
  <h2 className="text-2xl font-bold text-center mb-4 text-orange-600">
    Your Feedback ⭐
  </h2>
  <RatingForm />
</div>

{/* Copyright Section */}
<div className="bg-orange-100 text-center py-4 mt-10">
  <p className="text-gray-700 text-sm">
    © {new Date().getFullYear()} Abhinandan Caterers. All rights reserved. <br />
    Developed by{" "}
    <a
      href="https://www.linkedin.com/in/subhradip-ghosh-7452b5258"
      target="_blank"
      rel="noopener noreferrer"
      className="text-orange-600 font-semibold hover:text-orange-800 transition-colors"
    >Subhradip Ghosh</a>
  </p>
</div>
    </div>
  );
};

export default About;