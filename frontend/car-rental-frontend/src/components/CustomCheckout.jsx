import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { loadStripe } from "@stripe/stripe-js";
import { Elements, CardElement, useStripe, useElements } from "@stripe/react-stripe-js";
import axios from "axios";

const stripePromise = loadStripe("pk_test_your_public_key_here");

const CheckoutForm = ({
  amount,
  carName,
  nic,
  phone,
  pickupDate,
  pickupTime,
  returnDate,
  returnTime,
}) => {
  const stripe = useStripe();
  const elements = useElements();
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [processing, setProcessing] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setProcessing(true);
    setError(null);

    try {
      const { data } = await axios.post("http://localhost:5000/create-payment-intent", {
        amount,
      });

      const cardElement = elements.getElement(CardElement);
      const { error: stripeError, paymentIntent } = await stripe.confirmCardPayment(data.clientSecret, {
        payment_method: {
          card: cardElement,
        },
      });

      if (stripeError) {
        setError(stripeError.message);
        setProcessing(false);
      } else if (paymentIntent.status === "succeeded") {
        navigate("/payment?status=success", {
          state: {
            carName,
            nic,
            phone,
            pickupDate,
            pickupTime,
            returnDate,
            returnTime,
            amount,
          },
        });
      } else {
        navigate("/payment?status=failed");
      }
    } catch (err) {
      setError(err.message);
      setProcessing(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 400, margin: "auto" }}>
      <CardElement options={{ hidePostalCode: true }} />
      <button type="submit" disabled={!stripe || processing} style={{ marginTop: 20, width: "100%", padding: 12 }}>
        {processing ? "Processing..." : `Pay $${(amount / 100).toFixed(2)}`}
      </button>
      {error && <div style={{ color: "red", marginTop: 10 }}>{error}</div>}
    </form>
  );
};

const CustomCheckout = () => {
  const location = useLocation();
  const {
    carName,
    amount,
    nic,
    phone,
    pickupDate,
    pickupTime,
    returnDate,
    returnTime,
  } = location.state || {};

  return (
    <Elements stripe={stripePromise}>
      <CheckoutForm
        amount={amount}
        carName={carName}
        nic={nic}
        phone={phone}
        pickupDate={pickupDate}
        pickupTime={pickupTime}
        returnDate={returnDate}
        returnTime={returnTime}
      />
    </Elements>
  );
};

export default CustomCheckout;
