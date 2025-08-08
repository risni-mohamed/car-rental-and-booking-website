import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const TermsAndConditions = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const carId = queryParams.get("carId");

  const handleBack = () => {
    navigate(`/booking?carId=${carId}`);
  };

  return (
    <div className="min-h-screen bg-gray-100 py-12 px-4">
      <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-blue-800 mb-6 underline underline-offset-4">
          Terms & Conditions
        </h1>

        <div className="text-gray-900 space-y-4 text-sm leading-relaxed">
          <p>
            1. Drivers must hold a valid license and be at least 21 years old.
          </p>
          <p>
            2. All bookings are subject to availability. Vehicles may be substituted with similar models.
          </p>
          <p>
            3. Fuel costs are borne by the renter. Vehicles must be returned with the same fuel level.
          </p>
          <p>
            4. Late returns may incur additional fees unless arranged in advance. (Extra each KM for 50/= R.s)
          </p>
          <p>
            5. Renter is responsible for any traffic violations or damages during the rental period.
          </p>
          <p>
            6. Bookings marked as “pending” must be confirmed by an admin. Renter will be notified upon confirmation.
          </p>
          <p>
            7. Cancellation or modification of bookings should be done at least 24 hours in advance.
          </p>
          <p>
            8. Insurance coverage is provided; however, negligent damage is not covered.
          </p>
          <p>
            9. If you want to book a car, you must agree and pay the booking fee in advance of half of the total booking amount.
          </p>
        </div>

        <div className="mt-8 text-center">
          <button
            onClick={handleBack}
            className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Back to Booking
          </button>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
