// src/components/Navbar.jsx
import { NavLink, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "All Doctors", path: "/doctors" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        {/* Logo */}
        <div
          className="flex items-center cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={assets.logo} alt="logo" className="w-30 md:w-44" />
        </div>

        {/* Desktop Menu - Updated Design */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              // Added relative class to hold the absolute bottom bar
              className={({ isActive }) =>
                isActive
                  ? "text-blue-600 relative transition duration-300"
                  : "hover:text-blue-500 relative transition duration-300"
              }
            >
              {link.name}
              {/* This span creates the dynamic bottom line */}
              <span
                className={`absolute bottom-[-6px] left-0 h-0.5 bg-blue-600 transition-all duration-300 ease-out ${
                  // Conditionally set width based on active state
                  ({ isActive }) => (isActive ? "w-full" : "w-0")
                }`}
              ></span>
            </NavLink>
          ))}
        </ul>

        {/* User / Mobile Menu */}
        <div className="flex items-center gap-4">
          {user ? (
            <div className="relative group">
              <img
                className="w-10 h-10 rounded-full object-cover cursor-pointer border-2 border-gray-300"
                src={assets.profile_pic}
                alt="profile"
              />
              <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-lg py-2 opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-300">
                <p
                  onClick={() => navigate("/my-profile")}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-md"
                >
                  My Profile
                </p>
                <p
                  onClick={() => navigate("/my-appointments")}
                  className="px-4 py-2 hover:bg-gray-100 cursor-pointer rounded-md"
                >
                  My Appointments
                </p>
                <p
                  onClick={logout}
                  className="px-4 py-2 hover:bg-red-100 text-red-600 cursor-pointer rounded-md"
                >
                  Logout
                </p>
              </div>
            </div>
          ) : (
            <button
              onClick={() => navigate("/login")}
              className="hidden md:block bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition duration-300"
            >
              Create Account
            </button>
          )}

          {/* Mobile menu button */}
          <button
            className="md:hidden flex items-center justify-center p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600"
            onClick={() => setShowMenu(!showMenu)}
          >
            <img src={assets.menu_icon} alt="menu" className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {showMenu && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col gap-3 px-6 py-4 font-medium text-gray-700">
            {navLinks.map((link) => (
              <li key={link.name}>
                <NavLink
                  to={link.path}
                  onClick={() => setShowMenu(false)}
                  className="block py-2 hover:text-blue-600 transition duration-200"
                >
                  {link.name}
                </NavLink>
              </li>
            ))}
            {user ? (
              <>
                <li
                  className="py-2 hover:text-blue-600 cursor-pointer"
                  onClick={() => {
                    navigate("/my-profile");
                    setShowMenu(false);
                  }}
                >
                  My Profile
                </li>
                <li
                  className="py-2 hover:text-blue-600 cursor-pointer"
                  onClick={() => {
                    navigate("/my-appointments");
                    setShowMenu(false);
                  }}
                >
                  My Appointments
                </li>
                <li
                  className="py-2 hover:text-red-600 cursor-pointer"
                  onClick={() => {
                    logout();
                    setShowMenu(false);
                  }}
                >
                  Logout
                </li>
              </>
            ) : (
              <li
                className="py-2 hover:text-blue-600 cursor-pointer"
                onClick={() => {
                  navigate("/login");
                  setShowMenu(false);
                }}
              >
                Create Account
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
