import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { CheckCircle, XCircle } from "lucide-react";
import { db } from "../firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const status = queryParams.get("status");

  const [paymentData, setPaymentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("paymentDetails");
    if (stored) setPaymentData(JSON.parse(stored));
    setLoading(false);
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const saveBooking = async () => {
      if (!paymentData || status !== "success") return;

      const auth = getAuth();

      
      const unsubscribe = auth.onAuthStateChanged(async (user) => {
        if (!user) {
          console.log("No user logged in, cannot save booking.");
          return;
        }

        try {
          await addDoc(collection(db, "bookings"), {
            userEmail: user.email,
            carId: paymentData.carId,
            carName: paymentData.carName,
            nic: paymentData.nic,
            phone: paymentData.phone,
            pickupDate: paymentData.pickupDate,
            pickupTime: paymentData.pickupTime,
            returnDate: paymentData.returnDate,
            returnTime: paymentData.returnTime,
            amount: paymentData.amount,
            status: "pending",
            createdAt: serverTimestamp(),
          });

          localStorage.removeItem("paymentDetails");
          console.log("Booking saved");
          
        } catch (err) {
          console.error("Failed to save booking:", err);
        }
      });

      
      return () => unsubscribe();
    };

    saveBooking();
  }, [paymentData, status]);

  if (loading)
    return (
      <p className="text-center mt-10 text-gray-600">
        Loading payment details...
      </p>
    );

  if (status === "success" && !paymentData) {
    return (
      <p className="text-center mt-10 text-red-600">No booking data found.</p>
    );
  }

  const {
    carName,
    nic,
    phone,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
    amount,
  } = paymentData || {};

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white p-8 rounded-lg shadow-md text-center max-w-md w-full">
        {status === "success" ? (
          <>
            <CheckCircle className="text-green-600 w-16 h-16 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-green-700 mb-2">
              Payment Successful!
            </h1>
            <p className="text-gray-700 mb-4">Thank you for your booking.</p>
            <p className="text-gray-700 mb-4">Admin will confirm your booking shortly!</p>
            <div className="text-left text-sm text-gray-700 bg-green-50 p-4 rounded border mb-4">
              <p>
                <strong>Car:</strong> {carName}
              </p>
              <p>
                <strong>NIC:</strong> {nic}
              </p>
              <p>
                <strong>Phone:</strong> {phone}
              </p>
              <p>
                <strong>Pickup:</strong> {pickupDate} at {pickupTime}
              </p>
              <p>
                <strong>Return:</strong> {returnDate} at {returnTime}
              </p>
              <p>
                <strong>Amount Paid:</strong> Rs.{(amount / 100).toFixed(2)}
              </p>
            </div>

            <button
              onClick={() => navigate("/my-bookings")}
              className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition"
            >
              View My Bookings
            </button>
          </>
        ) : (
          <>
            <XCircle className="text-red-600 w-16 h-16 mx-auto mb-4" />
            <h1 className="text-2xl font-bold text-red-700 mb-2">
              Payment Failed
            </h1>
            <p className="text-gray-700 mb-6">
              Something went wrong. Please try again.
            </p>
            <button
              onClick={() => navigate("/cars")}
              className="bg-red-600 text-white px-6 py-3 rounded-lg hover:bg-red-700 transition"
            >
              Back to Cars
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Payment;
