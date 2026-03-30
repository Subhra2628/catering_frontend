
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

const Members = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const membersPerPage = 4;

  const indexOfLast = currentPage * membersPerPage;
  const indexOfFirst = indexOfLast - membersPerPage;
  const currentMembers = members.slice(indexOfFirst, indexOfLast);

  useEffect(() => {
    fetch("https://catering-backend-production-3584.up.railway.app/api/members")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch members");
        return res.json();
      })
      .then((data) => {
        setMembers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);
console.log("Members:", members);
  return (
    <div
      className="min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/About.jpg')" }}
    >
      <div className="bg-black/70 min-h-screen px-6 py-10">
        <h1 className="text-4xl font-extrabold text-center text-white mb-10 tracking-wide">
          Meet Our Team 👨‍🍳
        </h1>

        {loading && (
          <p className="text-center text-white text-lg animate-pulse">
            Loading members...
          </p>
        )}

        {error && (
          <p className="text-center text-red-400 text-lg">{error}</p>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 place-items-center">
            {currentMembers.map((member, index) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group w-56 p-5 bg-white/20 backdrop-blur-xl rounded-3xl shadow-2xl text-center border border-white/20 hover:scale-105 transition duration-300"
              >
                <div className="relative w-24 h-24 mx-auto mb-4">
                  <img
                    src={`https://catering-backend-production-3584.up.railway.app${member.image}`}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover border-4 border-yellow-400 shadow-md"
                  />
                  <span className="absolute inset-0 rounded-full border-2 border-yellow-300 animate-ping opacity-20"></span>
                </div>

                <h2 className="text-xl font-bold text-yellow-300 group-hover:text-yellow-400">
                  {member.name}
                </h2>

                <p className="text-sm font-medium text-indigo-200 mt-1">
                  {member.role}
                </p>

                {/* <p className="text-xs text-gray-300 mt-1">
                  {member.phone}
                </p> */}
              </motion.div>
            ))}
          </div>
        )}

        {/* Pagination */}
        <div className="flex justify-center mt-10 gap-3 flex-wrap">
          {Array.from(
            { length: Math.ceil(members.length / membersPerPage) },
            (_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`px-4 py-2 rounded-full font-semibold transition-all duration-300 ${
                  currentPage === i + 1
                    ? "bg-gradient-to-r from-yellow-400 to-orange-500 text-black scale-110"
                    : "bg-white/20 text-white hover:bg-white/40"
                }`}
              >
                {i + 1}
              </button>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Members;