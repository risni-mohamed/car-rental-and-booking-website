import React from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Car,
  Wrench,
  FileText,
  MessagesSquare,
  ClipboardList,
  Settings,
  Users,
  ShieldCheck,
} from "lucide-react";


const AdminLayout = () => {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-900 text-white flex flex-col justify-between">
        <div className="p-6 space-y-6">
          <h1 className="text-2xl font-bold mb-6 text-blue-400">Admin Panel</h1>
          <nav className="flex flex-col space-y-3">
            <NavItem to="/admin/dashboard" icon={<LayoutDashboard size={18} />} label="Dashboard" />
            <NavItem to="/admin/manage-cars" icon={<Car size={18} />} label="Manage Cars" />
            <NavItem to="/admin/manage-services" icon={<Wrench size={18} />} label="Manage Services" />
            <NavItem to="/admin/manage-blogs" icon={<FileText size={18} />} label="Manage Blogs" />
            <NavItem to="/admin/reviews" icon={<MessagesSquare size={18} />} label="Review" />
            <NavItem to="/admin/manage-bookings" icon={<ClipboardList size={18} />} label="Manage Bookings" />
            <NavItem to="/admin/manage-admins" icon={<ShieldCheck size={18} />} label="Manage Admins" />
            <NavItem to="/admin/manage-users" icon={<Users size={18} />} label="Users" />
</nav>

        </div>

        <div className="p-6 border-t border-gray-700">
          <NavLink
            to="/admin/settings"
            className={({ isActive }) =>
              `flex items-center gap-2 hover:text-blue-400 ${isActive ? "text-blue-400" : ""}`
            }
          >
            <Settings size={18} />
            <span>Settings</span>
          </NavLink>
        </div>
      </aside>

      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
};

const NavItem = ({ to, icon, label }) => (
  <NavLink
    to={to}
    className={({ isActive }) =>
      `flex items-center gap-3 px-2 py-2 rounded-md hover:bg-gray-800 transition ${
        isActive ? "bg-gray-800 text-blue-400" : ""
      }`
    }
  >
    {icon}
    <span>{label}</span>
  </NavLink>
);

export default AdminLayout;
