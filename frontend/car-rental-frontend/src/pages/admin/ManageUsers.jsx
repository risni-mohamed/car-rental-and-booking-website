import React, { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import toast from 'react-hot-toast';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchUsers = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, 'users'));
      const usersList = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
          ...data,
          createdAt: data.createdAt || new Date().toISOString(),
        };
      });
      setUsers(usersList);
    } catch (error) {
      console.error('Error fetching users:', error);
      toast.error('Failed to fetch users.');
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const filteredUsers = users.filter(
    user =>
      user.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-tr from-blue-50 via-white to-purple-50 p-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold mb-6 text-gray-800 mt-10">
          Users
        </h1>
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search users..."
          className="px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>

      <div className="overflow-x-auto rounded-3xl shadow-lg bg-white">
        <table className="min-w-full border-collapse border border-gray-300 rounded-3xl">
          <thead className="bg-blue-100 text-blue-800 uppercase text-xs font-semibold tracking-wide">
            <tr>
              <th className="p-4 text-left font-bold text-gray-700 border border-gray-300">User ID</th>
              <th className="p-4 text-left font-bold text-gray-700 border border-gray-300">Full Name</th>
              <th className="p-4 text-left font-bold text-gray-700 border border-gray-300">Email</th>
              <th className="p-4 text-left font-bold text-gray-700 border border-gray-300">Created At</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user) => (
                <tr key={user.uid} className="hover:bg-purple-50 transition">
                  <td className="p-4 border border-gray-300 break-words">{user.uid}</td>
                  <td className="p-4 border border-gray-300">{user.fullName}</td>
                  <td className="p-4 border border-gray-300">{user.email}</td>
                  <td className="p-4 border border-gray-300">
                    {user.createdAt?.toDate
                      ? user.createdAt.toDate().toLocaleString()
                      : new Date(user.createdAt).toLocaleString()}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" className="text-center p-6 text-gray-500">
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
