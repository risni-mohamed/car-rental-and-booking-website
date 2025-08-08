import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase"; 

const CarDetails = () => {
  const { carId } = useParams();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const docRef = doc(db, "cars", carId);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          setCar({ id: docSnap.id, ...docSnap.data() });
        } else {
          setCar(null);
        }
      } catch (error) {
        console.error("Error fetching car:", error);
        setCar(null);
      } finally {
        setLoading(false);
      }
    };

    fetchCar();
  }, [carId]);

  if (loading) {
    return <div className="text-center py-20 text-xl">Loading car details...</div>;
  }

  if (!car) {
    return <div className="text-center py-20 text-xl">Car not found.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <div className="flex flex-col lg:flex-row items-start gap-8">
        
        <img
          src={car.imageUrl}
          alt={`${car.brand} ${car.model}`}
          className="w-full lg:w-1/2 h-80 object-cover rounded-xl shadow-lg"
        />

        <div className="flex-1">
          <h1 className="text-4xl font-bold text-blue-800 mb-2">
            {car.brand} {car.model}
          </h1>
          <p className="text-gray-600 text-lg mb-4">{car.year}</p>
          <p className="text-blue-700 font-semibold text-xl mb-6">
            Rs. {car.price}/day
          </p>
          <p className="text-gray-700 mb-6">{car.description || "No description available."}</p>

          <Link
            to="/booking"
            className="inline-block bg-blue-700 text-white px-6 py-3 rounded-xl hover:bg-blue-800 transition"
          >
            Book Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default CarDetails;
