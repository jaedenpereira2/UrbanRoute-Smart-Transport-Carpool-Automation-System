import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [role, setRole] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");

    setIsLoggedIn(!!token);
    setRole(savedRole);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.href = "/";
  };

  return (
    <nav className="backdrop-blur-xl bg-secondary/60 border-b border-primary/20 fixed w-full top-0 left-0 z-50 shadow-lg">
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-extrabold text-primary tracking-wide"
        >
          UrbanRoute
        </Link>

        {/* Menu */}
        <div className="flex gap-6 text-gray-300 font-medium items-center">

          <Link to="/" className="hover:text-primary transition">
            Home
          </Link>

          <Link to="/about" className="hover:text-primary transition">
            About
          </Link>

          {/* DRIVER ROUTES */}
          {isLoggedIn && role === "driver" && (
            <>
              <Link to="/driver-dashboard" className="hover:text-primary transition">
                Driver Panel
              </Link>
              <Link to="/create-bus" className="hover:text-primary transition">
                Create Bus Schedule
              </Link>
              <Link to="/create-carpool" className="hover:text-primary transition">
                Create Carpool
              </Link>
              <Link to="/driver-passengers" className="hover:text-primary transition">
                My Passengers
              </Link>
            </>
          )}

          {/* PASSENGER ROUTES */}
          {isLoggedIn && role === "passenger" && (
            <>
              <Link to="/passenger-dashboard" className="hover:text-primary transition">
                Passenger Panel
              </Link>
              <Link to="/request-carpool" className="hover:text-primary transition">
                Request Carpool
              </Link>
              <Link to="/schedules" className="hover:text-primary transition">
                Bus Schedules
              </Link>
              <Link to="/carpool-schedules" className="hover:text-primary transition">
                Carpool Matches
              </Link>
            </>
          )}

          {/* Login / Logout */}
          {!isLoggedIn ? (
            <Link
              to="/login"
              className="hover:text-primary transition duration-200"
            >
              Login
            </Link>
          ) : (
            <button
              onClick={handleLogout}
              className="px-4 py-2 rounded-xl bg-white text-black font-semibold hover:bg-gray-200 transition duration-200"
            >
              Logout
            </button>
          )}

        </div>
      </div>
    </nav>
  );
}
