import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from './components/Footer';
import ScrollToTop from "./components/ScrollToTop";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import BlogPost from "./pages/BlogPost";


import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import ManageCars from "./pages/admin/ManageCars";
import ManageServices from "./pages/admin/ManageServices";
import ManageBlogs from "./pages/admin/ManageBlogs";
import Review from "./pages/admin/Review";
import ManageBookings from "./pages/admin/ManageBookings";

const AppContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      <ScrollToTop />
      <Navbar /> 

      <Routes>
      
        <Route path="/" element={<Home />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:carId" element={<CarDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/blog/:id" element={<BlogPost />} />

        
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="manage-cars" element={<ManageCars />} />
          <Route path="manage-services" element={<ManageServices />} />
          <Route path="manage-blogs" element={<ManageBlogs />} />
          <Route path="reviews" element={<Review />} />
          <Route path="manage-bookings" element={<ManageBookings />} />
        </Route>
      </Routes>

      {!isAdminRoute && <Footer />} 
    </>
  );
};

export default AppContent;
