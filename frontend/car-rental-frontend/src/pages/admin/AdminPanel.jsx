import React from "react";
import { Outlet, Link } from "react-router-dom";

const AdminPanel = () => {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white p-6 space-y-6">
        <h2 className="text-2xl font-bold mb-6">Admin Panel</h2>
        <nav className="space-y-4">
          <Link to="dashboard" className="block hover:text-blue-400">
            Dashboard
          </Link>
          <Link to="manage-cars" className="block hover:text-blue-400">
            Manage Cars
          </Link>
          <Link to="manage-services" className="block hover:text-blue-400">
            Manage Services
          </Link>
          <Link to="manage-blogs" className="block hover:text-blue-400">
            Manage Blogs
          </Link>
          <Link to="reviews" className="block hover:text-blue-400">
            Review
          </Link>
          <Link to="manage-bookings" className="block hover:text-blue-400">
            Manage Bookings
          </Link>
          <Link to="manage-users" className="block hover:text-blue-400">
            Users
          </Link>
        </nav>
      </aside>

      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminPanel;
