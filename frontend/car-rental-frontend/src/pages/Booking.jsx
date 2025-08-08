import React, { useState, useEffect } from "react";
import { useLocation, useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import axios from "axios";
import { CalendarDays, Clock, Phone, IdCard } from "lucide-react";

const Booking = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { loggedInUser } = useAuth();

  const [selectedCar, setSelectedCar] = useState(location.state?.car || null);
  const [nic, setNic] = useState("");
  const [phone, setPhone] = useState("");
  const [pickupDate, setPickupDate] = useState("");
  const [pickupTime, setPickupTime] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("");
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [paymentType, setPaymentType] = useState("half");

  useEffect(() => {
    window.scrollTo(0, 0);
    if (location.state?.car) {
      localStorage.setItem("selectedCar", JSON.stringify(location.state.car));
    } else {
      const storedCar = localStorage.getItem("selectedCar");
      if (storedCar) {
        setSelectedCar(JSON.parse(storedCar));
      }
    }
  }, [location.state]);

  const getDaysBetween = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);
    const diffTime = endDate - startDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  };

  const rentalDays = pickupDate && returnDate ? getDaysBetween(pickupDate, returnDate) : 1;
  const totalAmount = selectedCar ? selectedCar.price * rentalDays : 0;
  const amountToPay = paymentType === "full" ? totalAmount : totalAmount / 2;

  const handlePayment = async (e) => {
    e.preventDefault();
    if (!agreeTerms) return alert("You must agree to the terms.");

    const paymentDetails = {
      carId: selectedCar.id,
      carName: `${selectedCar.brand} ${selectedCar.model}`,
      userEmail: loggedInUser.email,
      nic,
      phone,
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
      rentalDays,
      fullAmount: totalAmount,
      paymentType,
      amount: amountToPay * 100,
    };

    localStorage.setItem("paymentDetails", JSON.stringify(paymentDetails));

    try {
      const res = await axios.post("http://localhost:5000/create-checkout-session", {
        ...paymentDetails,
        price: amountToPay,
      });

      window.location.href = res.data.url;
    } catch (err) {
      console.error("Stripe checkout error:", err);
      alert("Payment failed. Try again.");
    }
  };

  if (!selectedCar) {
    return <div className="text-center text-red-500 mt-10">No car selected for booking.</div>;
  }

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-lg shadow-xl overflow-hidden mt-24">
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white text-center py-6 px-4">
        <h1 className="text-3xl font-bold">Book Your Ride</h1>
        <p className="mt-2 text-sm">
          {selectedCar.brand} {selectedCar.model} - Rs.{selectedCar.price}/day
        </p>
      </div>

      <form onSubmit={handlePayment} className="p-6 space-y-5">
        <div className="flex items-center gap-3 border px-4 py-2 rounded">
          <IdCard className="text-gray-500" />
          <input
            required
            type="text"
            placeholder="NIC Number"
            value={nic}
            onChange={(e) => setNic(e.target.value)}
            className="w-full outline-none"
          />
        </div>

        <div className="flex items-center gap-3 border px-4 py-2 rounded">
          <Phone className="text-gray-500" />
          <input
            required
            type="tel"
            placeholder="Phone Number"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full outline-none"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="flex items-center gap-3 border px-4 py-2 rounded">
            <CalendarDays className="text-gray-500" />
            <input
              required
              type="date"
              value={pickupDate}
              onChange={(e) => setPickupDate(e.target.value)}
              className="w-full outline-none"
            />
          </div>
          <div className="flex items-center gap-3 border px-4 py-2 rounded">
            <Clock className="text-gray-500" />
            <input
              required
              type="time"
              value={pickupTime}
              onChange={(e) => setPickupTime(e.target.value)}
              className="w-full outline-none"
            />
          </div>
          <div className="flex items-center gap-3 border px-4 py-2 rounded">
            <CalendarDays className="text-gray-500" />
            <input
              required
              type="date"
              value={returnDate}
              onChange={(e) => setReturnDate(e.target.value)}
              className="w-full outline-none"
            />
          </div>
          <div className="flex items-center gap-3 border px-4 py-2 rounded">
            <Clock className="text-gray-500" />
            <input
              required
              type="time"
              value={returnTime}
              onChange={(e) => setReturnTime(e.target.value)}
              className="w-full outline-none"
            />
          </div>
        </div>

        
        <div className="flex gap-6 mt-4 text-sm text-gray-700">
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paymentType"
              value="half"
              checked={paymentType === "half"}
              onChange={(e) => setPaymentType(e.target.value)}
            />
            Pay 50% Now
          </label>
          <label className="flex items-center gap-2">
            <input
              type="radio"
              name="paymentType"
              value="full"
              checked={paymentType === "full"}
              onChange={(e) => setPaymentType(e.target.value)}
            />
            Pay Full Amount
          </label>
        </div>

        
        {pickupDate && returnDate && (
          <div className="mt-2 text-sm text-gray-800 bg-gray-50 p-4 rounded border">
            <p>Rental Duration: <strong>{rentalDays} day(s)</strong></p>
            <p>Total Price: <strong>Rs. {totalAmount}</strong></p>
            <p>Amount to Pay Now ({paymentType === "full" ? "100%" : "50%"}): <strong>Rs. {amountToPay}</strong></p>
          </div>
        )}

        <div className="flex items-start gap-2 text-sm mt-2 text-gray-700">
          <input
            id="terms"
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="mt-1 accent-blue-600"
          />
          <label htmlFor="terms">
            I agree to the{" "}
            <Link to="/terms" className="text-blue-600 underline">
              Terms and Conditions
            </Link>
          </label>
        </div>

        <button
          type="submit"
          disabled={!agreeTerms}
          className={`w-full py-3 rounded font-semibold transition ${
            agreeTerms
              ? "bg-gradient-to-r from-blue-600 to-indigo-700 text-white hover:opacity-90"
              : "bg-gray-400 text-white cursor-not-allowed"
          }`}
        >
          Proceed to Payment
        </button>
      </form>
    </div>
  );
};

export default Booking;
