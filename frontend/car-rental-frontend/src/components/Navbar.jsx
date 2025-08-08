import React, { useState, useEffect } from "react";
import { CarFront, LogIn, UserPlus, LogOut } from "lucide-react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user"));
    const adminToken = localStorage.getItem("adminToken");

    if (adminToken) {
      setLoggedInUser({ email: localStorage.getItem("adminEmail"), role: "admin" });
    } else if (user) {
      setLoggedInUser(user);
    } else {
      setLoggedInUser(null);
    }
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("adminToken");
    setLoggedInUser(null);
    navigate("/");
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="bg-gradient-to-r from-blue-50 to-blue-300 shadow-lg py-2 px-6 flex justify-between items-center fixed top-0 left-0 w-full z-50">
      <div className="flex items-center gap-2 font-bold text-2xl bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-500 animate-gradient">
        <CarFront className="w-8 h-8 text-blue-700 animate-bounce" />
        <Link to="/" className="tracking-wide hover:tracking-wider transition-all duration-300">
          Rent Go
        </Link>
      </div>

      {!location.pathname.startsWith("/admin") && (
        <div className="hidden md:flex gap-8 text-gray-600 font-medium text-base">
          {["/", "/cars", "/services", "/blog", "/about"].map((path, index) => {
            const labels = ["Home", "Cars", "Services", "Blog", "About"];
            return (
              <NavLink
                key={path}
                to={path}
                className={({ isActive }) =>
                  `relative px-2 py-1 rounded-md transition-all duration-300 font-medium
                   ${isActive ? "text-blue-700" : "text-gray-600 hover:text-blue-700"}
                   hover:scale-105 hover:bg-blue-50
                   before:content-[''] before:absolute before:left-0 before:bottom-0 before:h-[2px] before:w-full
                   before:scale-x-0 before:origin-left before:transition-transform before:duration-300
                   hover:before:scale-x-100 before:bg-gradient-to-r before:from-blue-500 before:to-blue-700
                   ${isActive ? "before:scale-x-100" : ""}`
                }
              >
                {labels[index]}
              </NavLink>
            );
          })}

          {loggedInUser && loggedInUser.role !== "admin" && (
            <NavLink
              to="/my-bookings"
              className={({ isActive }) =>
                `relative px-2 py-1 rounded-md transition-all duration-300 font-medium
                 ${isActive ? "text-blue-700" : "text-gray-600 hover:text-blue-700"}
                 hover:scale-105 hover:bg-blue-50
                 before:content-[''] before:absolute before:left-0 before:bottom-0 before:h-[2px] before:w-full
                 before:scale-x-0 before:origin-left before:transition-transform before:duration-300
                 hover:before:scale-x-100 before:bg-gradient-to-r before:from-blue-500 before:to-blue-700
                 ${isActive ? "before:scale-x-100" : ""}`
              }
            >
              My Bookings
            </NavLink>
          )}
        </div>
      )}

      <button className="md:hidden p-2" onClick={toggleMenu}>
        <span className="text-gray-600">☰</span>
      </button>

      {isMenuOpen && (
        <div className="absolute top-16 right-0 bg-white shadow-lg p-4 rounded-md w-48">
          {["/", "/cars", "/services", "/blog", "/about"].map((path, index) => {
            const labels = ["Home", "Cars", "Services", "Blog", "About"];
            return (
              <NavLink
                key={path}
                to={path}
                className="block py-2 px-4 text-gray-600 hover:text-blue-700"
                onClick={() => setIsMenuOpen(false)}
              >
                {labels[index]}
              </NavLink>
            );
          })}
          {loggedInUser && loggedInUser.role !== "admin" && (
            <NavLink
              to="/my-bookings"
              className="block py-2 px-4 text-gray-600 hover:text-blue-700"
              onClick={() => setIsMenuOpen(false)}
            >
              My Bookings
            </NavLink>
          )}
        </div>
      )}

      <div className="flex items-center gap-4">
        {loggedInUser ? (
          <>
            <div className="text-gray-600">
              <span className="text-sm font-semibold">{loggedInUser.email}</span>
            </div>
            <button
              onClick={handleLogout}
              className="p-2 rounded-full hover:bg-red-100 transition duration-300"
              title="Logout"
            >
              <LogOut className="w-5 h-5 text-red-500" />
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              title="Login"
              className="p-2 rounded-full hover:bg-blue-100 transition duration-300"
            >
              <LogIn className="w-5 h-5 text-blue-600" />
            </Link>
            <Link
              to="/register"
              title="Register"
              className="p-2 rounded-full hover:bg-green-100 transition duration-300"
            >
              <UserPlus className="w-5 h-5 text-green-600" />
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
