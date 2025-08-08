import React, { useEffect, useState } from "react";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { useAuth } from "../contexts/AuthContext";
import heroImage from "../assets/car-hero.jpg";

const Cars = () => {
  const [cars, setCars] = useState([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [filters, setFilters] = useState({
    vehicleClass: "",
    fuelType: "",
    acType: "",
  });

  const navigate = useNavigate();
  const { loggedInUser } = useAuth();

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "cars"), (snapshot) => {
      const fetchedCars = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCars(fetchedCars);
    });

    return () => unsubscribe();
  }, []);

  const handleBookNow = (car) => {
  if (car.availability !== "available") return;

  if (loggedInUser) {
    navigate(`/booking?carId=${car.id}`, { state: { car } });
  } else {
    alert("You must be logged in to book a car.");
    navigate("/login");
  }
};


  const filteredCars = cars.filter((car) => {
    return (
      (!filters.vehicleClass || car.vehicleClass === filters.vehicleClass) &&
      (!filters.fuelType || car.fuelType === filters.fuelType) &&
      (!filters.acType || car.acType === filters.acType)
    );
  });

  
  const vehicleClassOptions = [...new Set(cars.map((car) => car.vehicleClass))];
  const fuelTypeOptions = [...new Set(cars.map((car) => car.fuelType))];
  const acTypeOptions = [...new Set(cars.map((car) => car.acType))];

  return (
    <div>
      <div
        className="relative bg-cover bg-center h-[320px] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="text-center px-4"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 drop-shadow-md">
            Explore Our <span className="text-blue-400">Cars</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-200">
            Choose from a wide variety of reliable and stylish vehicles.
          </p>
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 mt-10 mb-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
        <select
          value={filters.vehicleClass}
          onChange={(e) => setFilters({ ...filters, vehicleClass: e.target.value })}
          className="border border-gray-300 p-2 rounded"
        >
          <option value="">All Vehicle Classes</option>
          {vehicleClassOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <select
          value={filters.fuelType}
          onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
          className="border border-gray-300 p-2 rounded"
        >
          <option value="">All Fuel Types</option>
          {fuelTypeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <select
          value={filters.acType}
          onChange={(e) => setFilters({ ...filters, acType: e.target.value })}
          className="border border-gray-300 p-2 rounded"
        >
          <option value="">All AC Types</option>
          {acTypeOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>

        <button
  onClick={() =>
    setFilters({
      vehicleClass: "",
      fuelType: "",
      acType: "",
    })
  }
  className="sm:col-span-3 w-full bg-gray-200 text-gray-700 px-4 py-2 rounded hover:bg-gray-300 transition"
>
  Reset Filters
</button>

      </div>

      <div className="max-w-7xl mx-auto pb-12 px-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredCars.slice(0, visibleCount).map((car) => (
          <div
            key={car.id}
            className="bg-white rounded-lg shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-[1.03] flex flex-col"
          >
            <img
              src={car.imageUrl}
              alt={car.model}
              className="w-full h-56 object-cover rounded-t-lg"
            />
            <div className="p-6 flex flex-col justify-between flex-grow">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-semibold text-blue-800">
                    {car.brand} {car.model}
                  </h3>
                  <span
                    className={`text-xs font-medium px-2 py-1 rounded-full ${
                      car.availability === "available"
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {car.availability}
                  </span>
                </div>
                <p className="text-gray-600">Year: {car.year}</p>
                <p className="text-gray-600 text-sm">Class: {car.vehicleClass}</p>
                <p className="text-gray-600 text-sm">Fuel: {car.fuelType}</p>
                <p className="text-gray-600 text-sm mb-1">AC Type: {car.acType}</p>
                <p className="text-blue-700 font-bold mb-1">Rs. {car.price}/day</p>
                <p className="text-gray-500 text-sm mb-2">Vehicle No: {car.vehicleNumber}</p>
              </div>

              <div className="mt-4 space-y-2">
                {/*<Link
                  to={`/cars/${car.id}`}
                  className="block bg-blue-700 text-white text-center px-6 py-2 rounded-lg hover:bg-blue-800 transition"
                >
                  View Details
                </Link>*/}

                <button
                  disabled={car.availability !== "available"}
                  className={`w-full text-center px-6 py-2 rounded-lg transition font-medium ${
                    car.availability === "available"
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : "bg-gray-300 text-gray-500 cursor-not-allowed"
                  }`}
                  onClick={() => handleBookNow(car)}
                >
                  {car.availability === "available" ? "Book Now" : "Unavailable"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {visibleCount < filteredCars.length && (
        <div className="text-center my-8">
          <button
            onClick={() => setVisibleCount(visibleCount + 6)}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            Load More
          </button>
        </div>
      )}
    </div>
  );
};

export default Cars;
