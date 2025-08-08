import React, { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  deleteDoc,
  doc,
  updateDoc,
  getDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "../../firebase";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");


  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "bookings"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setBookings(data);
    });

    return () => unsubscribe();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this booking?")) return;
    await deleteDoc(doc(db, "bookings", id));
    alert("Deleted");
  };

  const handleConfirm = async (id) => {
    try {
      const bookingRef = doc(db, "bookings", id);
      const bookingSnap = await getDoc(bookingRef);
      const bookingData = bookingSnap.data();

      await updateDoc(bookingRef, { status: "confirmed" });

      if (bookingData.carId) {
        const carRef = doc(db, "cars", bookingData.carId);
        await updateDoc(carRef, { availability: "unavailable" });
      }

      alert("Booking confirmed and car marked as unavailable.");
    } catch (error) {
      console.error("Confirm error:", error);
    }
  };

  const handleReturn = async (id) => {
    try {
      const bookingRef = doc(db, "bookings", id);
      const bookingSnap = await getDoc(bookingRef);
      const bookingData = bookingSnap.data();

      if (bookingData.carId) {
        const carRef = doc(db, "cars", bookingData.carId);
        await updateDoc(carRef, { availability: "available" });
      }

      await updateDoc(bookingRef, {
        status: "returned",
        returnedAt: serverTimestamp(),
      });

      alert("Car returned. Status updated and car is now available.");
    } catch (error) {
      console.error("Return error:", error);
    }
  };
  const filteredBookings = bookings.filter(
  (booking) =>
    booking.userEmail?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    booking.carName?.toLowerCase().includes(searchTerm.toLowerCase())
);


  return (
    <div className="p-6 overflow-x-auto">
      <h1 className="text-4xl font-bold mb-6 text-gray-800 mt-10">
        Manage Bookings
      </h1>

      <div className="mb-4">
  <input
    type="text"
    placeholder="Search by customer email or car name..."
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
  />
</div>


      {bookings.length === 0 ? (
        <p className="text-gray-600">No bookings found.</p>
      ) : (
        <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-md text-sm">
          <thead className="bg-blue-100 text-blue-800 uppercase text-xs font-semibold tracking-wide">
            <tr className="bg-gray-100 text-gray-700">
              <th className="px-4 py-2">Customer</th>
              <th className="px-4 py-2">Car</th>
              <th className="px-4 py-2">NIC</th>
              <th className="px-4 py-2">Phone</th>
              <th className="px-4 py-2">Pickup</th>
              <th className="px-4 py-2">Return</th>
              <th className="px-4 py-2">Amount</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Returned At</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
           {filteredBookings.map((booking) => (
              <tr key={booking.id} className="border-t hover:bg-gray-50">
                <td className="px-4 py-2">{booking.userEmail}</td>
                <td className="px-4 py-2">{booking.carName}</td>
                <td className="px-4 py-2">{booking.nic}</td>
                <td className="px-4 py-2">{booking.phone}</td>
                <td className="px-4 py-2">
                  {booking.pickupDate} <br /> {booking.pickupTime}
                </td>
                <td className="px-4 py-2">
                  {booking.returnDate} <br /> {booking.returnTime}
                </td>
                <td className="px-4 py-2">
                  Rs. {(booking.amount / 100).toFixed(2)}
                </td>
                <td className="px-4 py-2">
                  <span
                    className={`font-semibold ${
                      booking.status === "returned"
                        ? "text-blue-600"
                        : booking.status === "confirmed"
                        ? "text-green-600"
                        : "text-yellow-600"
                    }`}
                  >
                    {booking.status || "pending"}
                  </span>
                </td>
                <td className="px-4 py-2">
                  {booking.status === "returned" && booking.returnedAt
                    ? new Date(
                        booking.returnedAt.seconds * 1000
                      ).toLocaleString()
                    : "-"}
                </td>
                <td className="px-4 py-2 space-y-1">
                  <button
                    onClick={() => handleDelete(booking.id)}
                    className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded text-xs mr-1"
                  >
                    Delete
                  </button>
                  {(!booking.status || booking.status === "pending") && (
                    <button
                      onClick={() => handleConfirm(booking.id)}
                      className="bg-green-600 hover:bg-green-700 text-white px-2 py-1 rounded text-xs mr-1"
                    >
                      Confirm
                    </button>
                  )}
                  {booking.status === "confirmed" && (
                    <button
                      onClick={() => handleReturn(booking.id)}
                      className="bg-blue-600 hover:bg-blue-700 text-white px-2 py-1 rounded text-xs"
                    >
                      Return
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ManageBookings;
