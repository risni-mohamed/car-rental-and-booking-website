import React, { useEffect, useState } from "react";
import {
  collection,
  addDoc,
  onSnapshot,
  doc,
  deleteDoc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import { getAuth } from "firebase/auth";
import { Pencil, Trash2 } from "lucide-react";

function getBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
}

const ManageCars = () => {
  const [cars, setCars] = useState([]);
  const [formOpen, setFormOpen] = useState(false);
  const [editId, setEditId] = useState(null);
  const [notification, setNotification] = useState({ type: "", message: "" });

  const [carData, setCarData] = useState({
    brand: "",
    model: "",
    year: "",
    price: "",
    vehicleNumber: "",
    availability: "available",
    vehicleClass: "Luxury",
    fuelType: "Petrol",
    acType: "AC",
    photo: null,
  });

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "cars"), (snapshot) => {
      const carsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCars(carsData);
    });
    return () => unsub();
  }, []);

  const showNotification = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => setNotification({ type: "", message: "" }), 3000);
  };

  const handleAddOrUpdateCar = async (e) => {
    e.preventDefault();
    const auth = getAuth();
    const user = auth.currentUser;
    if (!user) return alert("You must be logged in as admin");

    try {
      const { photo, ...carInfo } = carData;
      let base64Image = null;
      if (photo) {
        base64Image = await getBase64(photo);
      }

      const carPayload = { ...carInfo, createdAt: new Date() };
      if (base64Image) {
        carPayload.imageUrl = base64Image;
      }

      if (editId) {
        await updateDoc(doc(db, "cars", editId), carPayload);
        showNotification("success", "Car updated successfully");
      } else {
        await addDoc(collection(db, "cars"), carPayload);
        showNotification("success", "Car added successfully");
      }

      setCarData({
        brand: "",
        model: "",
        year: "",
        price: "",
        vehicleNumber: "",
        availability: "available",
        vehicleClass: "Luxury",
        fuelType: "Petrol",
        acType: "AC",
        photo: null,
      });
      setFormOpen(false);
      setEditId(null);
    } catch (err) {
      console.error(err);
      showNotification("error", "Operation failed: " + err.message);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this car?")) {
      try {
        await deleteDoc(doc(db, "cars", id));
        showNotification("success", "Car deleted successfully");
      } catch (err) {
        showNotification("error", "Delete failed: " + err.message);
      }
    }
  };

  const handleEdit = (car) => {
    setCarData({
      brand: car.brand,
      model: car.model,
      year: car.year,
      price: car.price,
      vehicleNumber: car.vehicleNumber || "",
      availability: car.availability || "available",
      vehicleClass: car.vehicleClass || "Luxury",
      fuelType: car.fuelType || "Petrol",
      acType: car.acType || "AC",
      photo: null,
    });
    setEditId(car.id);
    setFormOpen(true);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "photo") {
      setCarData((prev) => ({ ...prev, photo: files[0] }));
    } else {
      setCarData((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800 mt-10">
  Manage Cars
</h1>


      {notification.message && (
        <div
          className={`mb-4 p-3 rounded text-white ${
            notification.type === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {notification.message}
        </div>
      )}

      {!formOpen && (
        <div className="text-center mb-6">
          <button
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition shadow"
            onClick={() => {
              setFormOpen(true);
              setEditId(null);
              setCarData({
                brand: "",
                model: "",
                year: "",
                price: "",
                vehicleNumber: "",
                availability: "available",
                vehicleClass: "Luxury",
                fuelType: "Petrol",
                acType: "AC",
                photo: null,
              });
            }}
          >
            Add New Car
          </button>
        </div>
      )}

      {formOpen && (
        <div className="bg-white p-6 rounded-2xl shadow-xl max-w-2xl mx-auto mb-8 hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {editId ? "Edit Car" : "Add New Car"}
          </h2>
          <form onSubmit={handleAddOrUpdateCar}>
            <div className="grid grid-cols-2 gap-4">
              {["brand", "model", "year", "price", "vehicleNumber"].map((field) => (
                <input
                  key={field}
                  type={field === "year" ? "number" : "text"}
                  name={field}
                  placeholder={field.charAt(0).toUpperCase() + field.slice(1)}
                  value={carData[field]}
                  onChange={handleChange}
                  required
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              ))}
              <select
                name="availability"
                value={carData.availability}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg"
              >
                <option value="available">Available</option>
                <option value="unavailable">Unavailable</option>
              </select>

              <select
                name="vehicleClass"
                value={carData.vehicleClass}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg"
              >
                <option value="Luxury">Luxury</option>
                <option value="Microcar">Microcar</option>
                <option value="Compact">Compact</option>
                <option value="Mid-size">Mid-size</option>
                <option value="Full-size">Full-size</option>
              </select>

              <select
                name="fuelType"
                value={carData.fuelType}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg"
              >
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
              </select>

              <select
                name="acType"
                value={carData.acType}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg"
              >
                <option value="AC">AC</option>
                <option value="Non-AC">Non-AC</option>
              </select>

              <input
                type="file"
                name="photo"
                accept="image/*"
                onChange={handleChange}
                className="p-2 border border-gray-300 rounded-lg"
              />
            </div>

            <div className="mt-4 flex gap-4">
              <button
                type="submit"
                className="bg-green-600 text-white px-5 py-2 rounded-lg hover:bg-green-700 transition font-medium"
              >
                {editId ? "Update Car" : "Add Car"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setFormOpen(false);
                  setEditId(null);
                  setCarData({
                    brand: "",
                    model: "",
                    year: "",
                    price: "",
                    vehicleNumber: "",
                    availability: "available",
                    vehicleClass: "Luxury",
                    fuelType: "Petrol",
                    acType: "AC",
                    photo: null,
                  });
                }}
                className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600 transition font-medium"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <div
  key={car.id}
  className="bg-white shadow-sm rounded-md overflow-hidden border hover:shadow-lg transition text-sm"
>

            {car.imageUrl && (
              <img
                src={car.imageUrl}
                alt={car.model}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-4">
              <h2 className="text-xl font-semibold">{car.brand} {car.model}</h2>
              <p className="text-gray-600">Year: {car.year}</p>
              <p className="text-gray-600">Price: Rs. {car.price}</p>
              <p className="text-gray-600">Vehicle No: {car.vehicleNumber}</p>
              <p className="text-gray-600">Class: {car.vehicleClass}</p>
              <p className="text-gray-600">Fuel: {car.fuelType}</p>
              <p className="text-gray-600">{car.acType}</p>
              <p className={`mt-1 font-medium ${
                car.availability === "available" ? "text-green-600" : "text-red-600"
              }`}>
                {car.availability === "available" ? "Available" : "Unavailable"}
              </p>
              <div className="mt-4 flex gap-2">
                <button
                  onClick={() => handleEdit(car)}
                  className="text-sm font-medium text-blue-600 border border-blue-600 px-4 py-1.5 rounded-lg hover:bg-blue-50 transition"
                >
                  <Pencil size={16} /> Edit
                </button>
                <button
                  onClick={() => handleDelete(car.id)}
                  className="text-sm font-medium text-red-600 border border-red-600 px-4 py-1.5 rounded-lg hover:bg-red-50 transition"
                >
                  <Trash2 size={16} /> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageCars;
