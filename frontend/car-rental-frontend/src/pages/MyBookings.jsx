import React, { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { useAuth } from "../contexts/AuthContext";

const MyBookings = () => {
  const { loggedInUser } = useAuth();
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    if (!loggedInUser) return;

    const q = query(
      collection(db, "bookings"),
      where("userEmail", "==", loggedInUser.email),
      where("status", "==", "confirmed")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setBookings(data);
    });

    return () => unsubscribe();
  }, [loggedInUser]);

  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800 mt-10">
        My Confirmed Bookings
      </h1>

      {bookings.length === 0 ? (
        <div className="text-gray-600 bg-yellow-50 border border-yellow-200 p-4 rounded-lg shadow-sm">
          No confirmed bookings found.
        </div>
      ) : (
        <div className="overflow-x-auto bg-white shadow-xl rounded-lg">
          <table className="w-full text-sm text-left">
            <thead className="bg-blue-600 text-white">
              <tr>
                <th className="px-5 py-3">Car</th>
                <th className="px-5 py-3">Pickup</th>
                <th className="px-5 py-3">Return</th>
                <th className="px-5 py-3">NIC</th>
                <th className="px-5 py-3">Phone</th>
                <th className="px-5 py-3">Amount (LKR)</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((booking, index) => (
                <tr
                  key={booking.id}
                  className={index % 2 === 0 ? "bg-gray-50" : "bg-white"}
                >
                  <td className="px-5 py-3 font-medium text-gray-800">
                    {booking.carName}
                  </td>
                  <td className="px-5 py-3 text-gray-700">
                    <span className="block">{booking.pickupDate}</span>
                    <span className="text-xs text-gray-500">{booking.pickupTime}</span>
                  </td>
                  <td className="px-5 py-3 text-gray-700">
                    <span className="block">{booking.returnDate}</span>
                    <span className="text-xs text-gray-500">{booking.returnTime}</span>
                  </td>
                  <td className="px-5 py-3">{booking.nic}</td>
                  <td className="px-5 py-3">{booking.phone}</td>
                  <td className="px-5 py-3 font-semibold text-green-700">
                    Rs. {booking.amount/100?.toLocaleString()}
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

export default MyBookings;
