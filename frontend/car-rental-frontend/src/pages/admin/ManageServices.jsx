import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";

const ManageServices = () => {
  const [services, setServices] = useState([]);
  const [serviceName, setServiceName] = useState("");
  const [description, setDescription] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const fetchServices = async () => {
    const snapshot = await getDocs(collection(db, "services"));
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  const handleAddOrUpdate = async () => {
    if (!serviceName.trim() || !description.trim()) return;

    if (editingId) {
      await updateDoc(doc(db, "services", editingId), {
        name: serviceName,
        description,
      });
    } else {
      await addDoc(collection(db, "services"), {
        name: serviceName,
        description,
      });
    }

    setServiceName("");
    setDescription("");
    setEditingId(null);
    setShowForm(false);
    fetchServices();
  };

  const handleEdit = (service) => {
    setServiceName(service.name);
    setDescription(service.description);
    setEditingId(service.id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    await deleteDoc(doc(db, "services", id));
    fetchServices();
  };

  return (
    <div className="p-6">
      <h1 className="text-4xl font-bold mb-6 text-gray-800 mt-10">
        Manage Services
      </h1>

      <div className="text-center mb-6">
        <button
          onClick={() => {
            setShowForm(!showForm);
            setServiceName("");
            setDescription("");
            setEditingId(null);
          }}
          className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition font-semibold"
        >
          {showForm ? "Close Form" : "Add Service"}
        </button>
      </div>

      {showForm && (
        <div className="bg-white p-6 rounded-2xl shadow-xl max-w-xl mx-auto mb-8 hover:shadow-2xl transition">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            {editingId ? "Edit Service" : "Add New Service"}
          </h2>
          <input
            type="text"
            placeholder="Service Name"
            value={serviceName}
            onChange={(e) => setServiceName(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <textarea
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border border-gray-300 p-3 rounded-lg mb-4 h-24 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <div className="flex gap-4">
            <button
              onClick={handleAddOrUpdate}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition font-medium"
            >
              {editingId ? "Update Service" : "Add Service"}
            </button>
            <button
              onClick={() => {
                setEditingId(null);
                setServiceName("");
                setDescription("");
                setShowForm(false);
              }}
              className="bg-gray-500 text-white px-5 py-2 rounded-lg hover:bg-gray-600 transition font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
  {services.length === 0 ? (
    <p className="text-center text-gray-500 col-span-full">No services added yet.</p>
  ) : (
    services.map((service) => (
      <div
        key={service.id}
        className="relative bg-white rounded-xl shadow-md border border-gray-200 hover:shadow-lg transition duration-300 p-6"
      >
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-t-xl"></div>

        <h3 className="text-xl font-semibold text-gray-800 mb-2">{service.name}</h3>

        <p className="text-gray-600 mb-5 line-clamp-3 hover:line-clamp-none transition-all duration-200">
          {service.description}
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={() => handleEdit(service)}
            className="text-sm font-medium text-blue-600 border border-blue-600 px-4 py-1.5 rounded-lg hover:bg-blue-50 transition"
          >
            Edit
          </button>
          <button
            onClick={() => handleDelete(service.id)}
            className="text-sm font-medium text-red-600 border border-red-600 px-4 py-1.5 rounded-lg hover:bg-red-50 transition"
          >
            Delete
          </button>
        </div>
      </div>
    ))
  )}
</div>


    </div>
  );
};

export default ManageServices;
