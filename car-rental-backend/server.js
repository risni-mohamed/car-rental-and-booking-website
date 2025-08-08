import express from "express";
import cors from "cors";
import Stripe from "stripe";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 5000;

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true,
}));
app.use(express.json());

app.post("/create-checkout-session", async (req, res) => {
  try {
    const {
      carId,
      carName,
      price,
      userEmail,
      nic,
      phone,
      pickupDate,
      pickupTime,
      returnDate,
      returnTime,
    } = req.body;

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      customer_email: userEmail, 
      line_items: [
        {
          price_data: {
            currency: "lkr", 
            product_data: {
              name: carName,
              description: `NIC: ${nic}, Phone: ${phone}\nPickup: ${pickupDate} ${pickupTime}, Return: ${returnDate} ${returnTime}`,
            },
            unit_amount: price * 100,
          },
          quantity: 1,
        },
      ],
      success_url: "http://localhost:3000/payment?status=success",
      cancel_url: "http://localhost:3000/payment?status=failed",

    });

    res.status(200).json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err.message);
    res.status(500).json({ error: "Payment session creation failed" });
  }
});


app.get("/test", (req, res) => {
  res.send("Backend working and CORS enabled.");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});


app.post("/create-payment-intent", async (req, res) => {
  const { amount } = req.body;

  try {
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount, 
      currency: "LKR", 
      payment_method_types: ["card"],
    });

    res.send({ clientSecret: paymentIntent.client_secret });
  } catch (error) {
    console.error("Payment Intent error:", error.message);
    res.status(500).json({ error: "Failed to create PaymentIntent" });
  }
});
