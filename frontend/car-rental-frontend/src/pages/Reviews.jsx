import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

const Reviews = () => {
  const [reviews, setReviews] = useState([]);
  const [filteredReviews, setFilteredReviews] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setReviews(data);
      setFilteredReviews(data);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (filter === "All") {
      setFilteredReviews(reviews);
    } else {
      setFilteredReviews(reviews.filter((r) => r.rating === parseInt(filter)));
    }
  }, [filter, reviews]);

  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = timestamp.toDate();
    return date.toLocaleString(); 
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="relative bg-gradient-to-r from-blue-100 to-indigo-100 py-12 mb-10 rounded-xl shadow text-center px-6">
        <h1 className="text-5xl font-bold text-blue-700 mb-4">Customer Reviews</h1>
        <p className="text-lg text-gray-600">
          Hear what our happy customers say about Rent Go.
        </p>
      </div>

      
      <div className="flex justify-end mb-6">
        <select
          className="p-2 border rounded-lg text-sm"
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Ratings</option>
          <option value="5">★★★★★ Only</option>
          <option value="4">★★★★ Only</option>
          <option value="3">★★★ Only</option>
          <option value="2">★★ Only</option>
          <option value="1">★ Only</option>
        </select>
      </div>

      
      <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {filteredReviews.map((review) => (
          <div
            key={review.id}
            className="bg-white border border-gray-200 shadow-sm hover:shadow-lg rounded-xl p-6 transition duration-300"
          >
            <h3 className="text-lg font-bold text-blue-700">{review.name}</h3>
            <p className="text-gray-500 text-sm">{review.userEmail}</p>

            <div className="flex space-x-1 my-2">
              {Array.from({ length: review.rating }, (_, i) => (
                <span key={i} className="text-yellow-500 text-lg">★</span>
              ))}
            </div>

            <p className="text-gray-700 mt-2">{review.comment}</p>

            <p className="text-gray-400 text-xs italic mt-3">Posted on {formatDate(review.createdAt)}</p>
          </div>
        ))}
      </div>

      
      <div className="mt-12 text-center">
        <Link
          to="/add-review"
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <PlusCircle className="w-5 h-5" />
          Add Your Review
        </Link>
      </div>
    </div>
  );
};

export default Reviews;
