import React, { useEffect, useState } from "react";
import { collection, onSnapshot, deleteDoc, doc, query, orderBy } from "firebase/firestore";
import { db } from "../../firebase";

const Review = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    const q = query(collection(db, "reviews"), orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setReviews(data);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this review?")) {
      await deleteDoc(doc(db, "reviews", id));
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return "";
    const date = timestamp.toDate();
    return date.toLocaleString();
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-gray-800 mt-10">Manage Reviews</h1>

      {reviews.length === 0 ? (
        <p className="text-gray-600 text-center">No reviews found.</p>
      ) : (
        <div className="overflow-x-auto bg-white shadow-xl rounded-lg">
          <table className="min-w-full text-sm text-left border border-gray-200">
            <thead className="bg-gradient-to-r from-blue-100 to-indigo-100 text-gray-700 uppercase text-xs">
              <tr>
                <th className="p-4 border-b">Name</th>
                <th className="p-4 border-b">Email</th>
                <th className="p-4 border-b text-center">Rating</th>
                <th className="p-4 border-b">Review</th>
                <th className="p-4 border-b">Date</th>
                <th className="p-4 border-b text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {reviews.map((review, index) => (
                <tr
                  key={review.id}
                  className={`hover:bg-gray-50 transition ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
                >
                  <td className="p-4 border-b font-medium text-gray-800">{review.name}</td>
                  <td className="p-4 border-b text-gray-600">{review.userEmail}</td>
                  <td className="p-4 border-b text-center">
                    <span className="inline-block bg-yellow-100 text-yellow-700 px-2 py-1 rounded-full text-xs font-semibold">
                      {"★".repeat(review.rating)}
                    </span>
                  </td>
                  <td className="p-4 border-b text-gray-700 whitespace-normal max-w-xs">{review.comment}</td>
                  <td className="p-4 border-b text-gray-500 text-sm">{formatDate(review.createdAt)}</td>
                  <td className="p-4 border-b text-center">
                    <button
                      onClick={() => handleDelete(review.id)}
                      className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-1 rounded-full shadow-sm transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Review;
