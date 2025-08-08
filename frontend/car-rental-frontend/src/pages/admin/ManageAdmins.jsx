import React, { useState, useEffect } from 'react';
import { addNewAdmin, fetchAdmins, deleteAdmin, updateAdminProfile } from '../../firebaseFunctions';

const Notification = ({ message, type }) => {
  if (!message) return null;
  const bgColor = type === 'error' ? 'bg-red-100 text-red-700 border-red-400' : 'bg-green-100 text-green-700 border-green-400';
  return (
    <div className={`${bgColor} border px-4 py-2 rounded mb-4`}>
      {message}
    </div>
  );
};

const ManageAdmins = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [admins, setAdmins] = useState([]);
  const [notification, setNotification] = useState({ message: '', type: '' });

  useEffect(() => {
    loadAdmins();
  }, []);

  useEffect(() => {
    if (notification.message) {
      const timer = setTimeout(() => setNotification({ message: '', type: '' }), 4000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  const loadAdmins = async () => {
    const fetchedAdmins = await fetchAdmins();
    setAdmins(fetchedAdmins);
  };

  const handleAddAdmin = async (e) => {
    e.preventDefault();
    if (!email || !password || !name) {
      setError('All fields are required.');
      return;
    }

    try {
      await addNewAdmin(email, password, name);
      setNotification({ message: 'Admin added successfully!', type: 'success' });
      setEmail('');
      setPassword('');
      setName('');
      setError('');
      loadAdmins();
    } catch (err) {
      console.error('Add admin error:', err);
      setError(err.message || 'Error adding admin. Please try again.');
      setNotification({ message: err.message || 'Error adding admin. Please try again.', type: 'error' });
    }
  };

  const handleEditAdmin = async (admin) => {
    const newName = prompt('Enter new name for admin:', admin.name);
    if (newName && newName !== admin.name) {
      try {
        await updateAdminProfile(admin.id, { name: newName });
        setNotification({ message: 'Admin updated successfully!', type: 'success' });
        loadAdmins();
      } catch (err) {
        setNotification({ message: 'Failed to update admin.', type: 'error' });
      }
    }
  };

  const handleDeleteAdmin = async (adminId) => {
    const confirmed = window.confirm('Are you sure you want to delete this admin?');
    if (confirmed) {
      try {
        await deleteAdmin(adminId);
        setNotification({ message: 'Admin deleted successfully!', type: 'success' });
        loadAdmins();
      } catch (err) {
        setNotification({ message: 'Failed to delete admin.', type: 'error' });
      }
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6 text-gray-800 mt-10">
        Add New Admin
        </h1>
      <Notification message={notification.message} type={notification.type} />
      <form onSubmit={handleAddAdmin} className="bg-white shadow-md rounded px-8 pt-6 pb-8 mb-6 space-y-4">
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Password</label>
          <input
            type="password"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div>
          <label className="block text-gray-700 font-semibold mb-1">Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        {error && <p className="text-red-500">{error}</p>}
        <button
          type="submit"
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add Admin
        </button>
      </form>

      <h3 className="text-xl font-semibold mb-3">Existing Admins</h3>
      <div className="overflow-x-auto">
  <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
    <thead className="bg-blue-100 text-blue-800 uppercase text-xs font-semibold tracking-wide">
      <tr>
        <th className="py-3 px-6 text-left uppercase tracking-wider font-semibold">Name</th>
        <th className="py-3 px-6 text-left uppercase tracking-wider font-semibold">Email</th>
        <th className="py-3 px-6 text-center uppercase tracking-wider font-semibold">Actions</th>
      </tr>
    </thead>
    <tbody>
      {admins.length > 0 ? (
        admins.map((admin, index) => (
          <tr
            key={index}
            className="border-b last:border-b-0 hover:bg-blue-50 transition-colors duration-300 cursor-pointer"
          >
            <td className="py-4 px-6 whitespace-nowrap text-gray-800 font-medium">{admin.name || 'N/A'}</td>
            <td className="py-4 px-6 whitespace-nowrap text-gray-600">{admin.email || 'N/A'}</td>
            <td className="py-4 px-6 whitespace-nowrap text-center">
              <button
                onClick={() => handleEditAdmin(admin)}
                className="text-indigo-600 hover:text-indigo-900 font-semibold mr-4"
                aria-label={`Edit ${admin.name}`}
              >
                Edit
              </button>
              <button
                onClick={() => handleDeleteAdmin(admin.id)}
                className="text-red-600 hover:text-red-900 font-semibold"
                aria-label={`Delete ${admin.name}`}
              >
                Delete
              </button>
            </td>
          </tr>
        ))
      ) : (
        <tr>
          <td colSpan="3" className="p-6 text-center text-gray-500 italic">
            No admins available
          </td>
        </tr>
      )}
    </tbody>
  </table>
</div>

    </div>
  );
};

export default ManageAdmins;
