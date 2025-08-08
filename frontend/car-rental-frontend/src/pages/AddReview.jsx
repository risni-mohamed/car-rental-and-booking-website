import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Star } from "lucide-react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useAuth } from "../contexts/AuthContext";

const AddReview = () => {
  const { loggedInUser } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [review, setReview] = useState("");

 
  useEffect(() => {
    if (!loggedInUser) {
      navigate("/login");
    } else {
      setName(loggedInUser.displayName || "");
    }
  }, [loggedInUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!loggedInUser) {
      alert("You must be logged in to submit a review.");
      return;
    }

    try {
      await addDoc(collection(db, "reviews"), {
        userEmail: loggedInUser.email,
        name: name || "Anonymous",
        rating,
        comment: review,
        createdAt: serverTimestamp(),
      });

      alert("Review submitted successfully!");
      setRating(0);
      setReview("");
    } catch (error) {
      console.error("Error saving review:", error);
      alert("Failed to submit review.");
    }
  };

  return (
    <div>
      <div className="relative bg-gradient-to-r from-blue-100 to-indigo-100 py-12 mb-10">
        <div className="max-w-4xl mx-auto text-center px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-blue-700 mb-4">
            Add Your Review
          </h1>
          <p className="text-lg text-gray-600">
            Share your experience with Rent Go and help others make informed decisions!
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto bg-white shadow-md p-8 rounded-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="name" className="block text-lg font-semibold text-gray-800">
              Your Name
            </label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              required
              className="w-full px-4 py-2 rounded-md border border-gray-300"
            />
          </div>

          <div>
            <label className="block text-lg font-semibold text-gray-800 mb-2">Your Rating</label>
            <div className="flex space-x-2">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  type="button"
                  key={star}
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHover(star)}
                  onMouseLeave={() => setHover(null)}
                  className="focus:outline-none"
                >
                  <Star
                    size={32}
                    className={`transition-colors ${
                      (hover || rating) >= star ? "text-yellow-400" : "text-gray-300"
                    }`}
                    fill={(hover || rating) >= star ? "#facc15" : "none"}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="review" className="block text-lg font-semibold text-gray-800">
              Your Review
            </label>
            <textarea
              id="review"
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Enter your review"
              required
              rows="5"
              className="w-full px-4 py-2 rounded-md border border-gray-300"
            ></textarea>
          </div>

          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-6 rounded-md"
            >
              Submit Review
            </button>
          </div>
        </form>

        <div className="text-center mt-8">
          <Link to="/reviews" className="text-blue-600 font-medium hover:underline">
            ← Back to Reviews
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AddReview;
