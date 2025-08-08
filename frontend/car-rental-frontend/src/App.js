import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./contexts/AuthContext";  

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Services from "./pages/Services";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Booking from "./pages/Booking";
import Reviews from "./pages/Reviews";
import AddReview from "./pages/AddReview";
import BlogPost from "./pages/BlogPost";
import MyBookings from "./pages/MyBookings";
import TermsAndConditions from "./pages/TermsAndConditions";
import CustomCheckout from "./components/CustomCheckout";
import Payment from "./pages/Payment";


// Admin Layout + Pages
import AdminLayout from "./pages/admin/AdminLayout";
import Dashboard from "./pages/admin/Dashboard";
import ManageCars from "./pages/admin/ManageCars";
import ManageServices from "./pages/admin/ManageServices";
import ManageBlogs from "./pages/admin/ManageBlogs";
import Review from "./pages/admin/Review";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageUsers from "./pages/admin/ManageUsers";  
import ManageAdmins from "./pages/admin/ManageAdmins"; 
import RevenueDetails from "./pages/admin/RevenueDetails"; 


const AppContent = () => {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: {
            background: "#f0f9ff",
            color: "#1e3a8a",
            borderRadius: "10px",
            padding: "12px 16px",
            fontSize: "14px",
            fontWeight: 500,
          },
          success: {
            iconTheme: {
              primary: "#10b981",
              secondary: "#ecfdf5",
            },
          },
          error: {
            iconTheme: {
              primary: "#ef4444",
              secondary: "#fee2e2",
            },
          },
        }}
      />

      <ScrollToTop />
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:id" element={<BlogPost />} />
        <Route path="/services" element={<Services />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/cars/:carId" element={<CarDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/add-review" element={<AddReview />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/terms" element={<TermsAndConditions />} />
        <Route path="/custom-checkout" element={<CustomCheckout amount={5000} />} />
        <Route path="/payment" element={<Payment />} />


        {/* Admin Routes */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="manage-cars" element={<ManageCars />} />
          <Route path="manage-services" element={<ManageServices />} />
          <Route path="manage-blogs" element={<ManageBlogs />} />
          <Route path="reviews" element={<Review />} />
          <Route path="manage-bookings" element={<ManageBookings />} />
          <Route path="manage-users" element={<ManageUsers />} />  
          <Route path="manage-admins" element={<ManageAdmins />} />  
          <Route path="revenue" element={<RevenueDetails />} />

        </Route>
      </Routes>

      {!isAdminRoute && <Footer />}
    </>
  );
};

const App = () => (
  <Router>
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  </Router>
);

export default App;
