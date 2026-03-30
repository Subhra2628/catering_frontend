

import React, { useState, useEffect } from "react";

const RatingForm = () => {
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [avgRating, setAvgRating] = useState(0);
  const [totalVotes, setTotalVotes] = useState(0);
  const [latest, setLatest] = useState(0);
  const [comments, setComments] = useState("");

  // Fetch average rating
  useEffect(() => {
    fetch("https://catering-backend-production-3584.up.railway.app/api/rating/manage/average")
      .then(res => res.json())
      .then(data => {
        setAvgRating(Number(data.avg_rating).toFixed(1));
        setTotalVotes(data.total_votes);
      })
      .catch(err => console.error(err));
  }, [submitted]); 

  // Fetch latest rating
  useEffect(() => {
    fetch("https://catering-backend-production-3584.up.railway.app/api/rating/manage/latest")
      .then(res => res.json())
      .then(data => setLatest(data.rating))
      .catch(err => console.error(err));
  }, [submitted]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!rating) {
      alert("Please select a rating before submitting!");
      return;
    }
    if (!comments.trim()) {
      alert("Please write a comment before submitting!");
      return;
    }

    try {
      const res = await fetch("https://catering-backend-production-3584.up.railway.app/api/rating/manage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ rating, comments }),
      });
      const data = await res.json();
      alert(data.message);
      setSubmitted(!submitted);
      setRating(0);
      setComments("");
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-r from-yellow-50 to-orange-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-md p-8 rounded-2xl shadow-2xl w-full max-w-md text-center space-y-6"
      >
        <h2 className="text-3xl font-bold text-orange-500 mb-2">Rate Us</h2>
        <p className="text-gray-700 mb-4">Select a rating from 1 to 10:</p>

        <div className="flex flex-wrap justify-center gap-3 mb-4">
          {[...Array(10)].map((_, i) => {
            const num = i + 1;
            return (
              <button
                key={num}
                type="button"
                onClick={() => setRating(num)}
                className={`w-10 h-10 flex items-center justify-center rounded-full font-bold text-white transition transform hover:scale-110 ${
                  rating === num ? "bg-orange-500 shadow-lg" : "bg-gray-300 hover:bg-orange-400"
                }`}
              >
                {num}
              </button>
            );
          })}
        </div>

        <textarea
          value={comments}
          onChange={(e) => setComments(e.target.value)}
          placeholder="Write your feedback..."
          className="w-full max-w-md p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400 resize-none"
          rows="4"
        />

        <button
          type="submit"
          className="w-full py-3 bg-gradient-to-r from-orange-400 to-pink-500 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition transform"
        >
          Submit Rating
        </button>

        {submitted && (
          <p className="text-green-600 font-semibold mt-4">
            Thank you for rating us!
          </p>
        )}
      </form>

      <div className="mt-6 text-center">
        <p className="text-xl font-semibold text-orange-600">
          Average Rating: {avgRating}/10
        </p>
        <p className="text-gray-700">Total Votes: {totalVotes}</p>
        <p className="text-gray-800 mt-2">Latest Rating: {latest}/10</p>
      </div>
    </div>
  );
};

export default RatingForm;