


import { NavLink, Link } from "react-router-dom";
import { useContext } from "react";
import { BookingContext } from "../../Context/BookingContext";
  import { useEffect, useState } from "react";
const BASE_URL = import.meta.env.VITE_BASE_URL;
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
const { bookingCount } = useContext(BookingContext);
const [bookingCountt, setBookingCount] = useState(0);

  const navItems = [
    { path: "/", label: "Home" },
    { path: "/book", label: "Book" },
    { path: "/members", label: "Members" },
    { path: "/about", label: "About" },
  ];




useEffect(() => {
  fetch(`${BASE_URL}/api/bookings/count`)
    .then(res => res.json())
    .then(data => setBookingCount(data.count))
    .catch(err => console.error(err));
}, []);

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/70 shadow-md px-6 py-3 flex justify-between items-center">

      {/* Logo */}
      <div className="flex items-center gap-3">
        <img
          src="Logo.jpg"
          alt="logo"
          className="h-10 w-10 rounded-full border-2 border-yellow-400 shadow"
        />
        <NavLink to="/" className="text-xl font-extrabold text-gray-800">
          Catering Service
        </NavLink>
      </div>

      {/* Desktop Menu */}
      <ul className="hidden md:flex items-center gap-8 font-medium">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink
              to={item.path}
              end={item.path === "/"}
              className={({ isActive }) =>
                `relative transition ${
                  isActive
                    ? "text-yellow-500 font-semibold"
                    : "text-gray-700 hover:text-yellow-500"
                }`
              }
            >
              {item.label}
              <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
            </NavLink>
          </li>
        ))}

        {/* <li>
          <Link
            to="/admin-dashboard"
            className="px-4 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-full shadow hover:scale-105 transition"
          >
            Admin
          </Link> */}
         <li className="relative">
  <Link
    to="/admin-dashboard"
    className="relative px-4 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-full shadow hover:scale-105 transition inline-block"
  >
    Admin

    {bookingCount > 0 && (
      <span className="absolute -top-2 -right-2 bg-yellow-400 text-black text-xs font-bold px-2 py-1 rounded-full">
        {bookingCount}
      </span>
    )}
  </Link>
</li>
        
      </ul>

      {/* Mobile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="md:hidden text-gray-800"
      >
        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 w-full bg-white shadow-lg rounded-b-2xl md:hidden">
          <ul className="flex flex-col items-center py-6 gap-5">
            {navItems.map((item) => (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  end={item.path === "/"}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    isActive
                      ? "text-yellow-500 font-semibold"
                      : "text-gray-700 hover:text-yellow-500"
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}

            <Link
              to="/admin-dashboard"
              onClick={() => setIsOpen(false)}
              className="px-5 py-2 bg-gradient-to-r from-red-500 to-red-700 text-white rounded-full shadow"
            >
              Admin Dashboard
            </Link>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;