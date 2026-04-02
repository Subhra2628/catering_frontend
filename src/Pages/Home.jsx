


import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const Images = [
    "bg.jpg",
    "Backgroundd.jpg",
    "Waitereee.jpg",
    "wait.jpg",
    "Waiters.jpg",
    "waiteee.jpg",
   
    "Homepagee.jpg"
  ];

  // Fetch events
  useEffect(() => {
    fetch("https://catering-backend-production-3584.up.railway.app/api/events")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Image Slider
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="font-sans">

      {/* Hero Section */}
      <div className="relative h-[450px] h-[300px] sm:h-[400px] overflow-hidden rounded-b-3xl">
        <div
          className="flex transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
        >
          {Images.map((img, index) => (
            <img
    key={index}
    src={img}
    className="w-full h-[450px] object-cover flex-shrink-0"
    alt="slider"
  />
          ))}
        </div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500">
              Abhinandan Caterers
            </h1>
            <p className="text-xl mt-3 text-gray-200">
              Make your events unforgettable ✨
            </p>
            <Link
              to="/book"
              aria-label="Book Now for Abhinandan Caterers"
              className="inline-block mt-6 px-8 py-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-bold rounded-full shadow-lg hover:scale-110 transition "
            >
              Book Now
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Events Section */}
      <div className="p-10 bg-gradient-to-br from-yellow-50 to-sky-100">
        <h2 className="text-4xl font-bold mb-10 text-center text-orange-600">
          Our Events
        </h2>

        {loading && <p className="text-center text-lg">Loading...</p>}
        {error && <p className="text-center text-red-500">{error}</p>}

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {!loading && !error && events.map((event, index) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative bg-white p-6 rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition duration-300"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-t-3xl"></div>

              <h3 className="text-2xl font-bold text-yellow-600 mb-3">
                {event.name}
              </h3>

              <p className="text-gray-700 mb-4">
                Price per head:
                <span className="block text-2xl font-bold text-orange-500 mt-1">
                  ₹{event.price_per_head}
                </span>
              </p>

              <Link
                to="/book"
                className="block text-center py-2 bg-gradient-to-r from-orange-400 to-pink-500 text-white rounded-lg font-semibold hover:scale-105 transition"
              >
                Book Now
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Extra Section */}
      <div className="p-10 text-center bg-white">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">
          Why Choose Us?
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto px-4 sm:px-0 text-center">
          We provide high-quality catering services with professional staff,
          delicious food, and unforgettable experiences for weddings, parties,
          and other events.
        </p>
      </div>
    </div>
  );
};

export default Home;