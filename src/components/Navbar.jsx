import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import logoH from "../assets/logoH.png";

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
    <nav className="w-full bg-blue-900 shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
          <img src={logoH} alt="Hospital Logo" className="w-20 md:w-24" />
        </div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-white">
          {navLinks.map(link => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                isActive ? "text-blue-300" : "hover:text-blue-200"
              }
            >
              {link.name}
            </NavLink>
          ))}

          {user && user.role !== "admin" && (
            <NavLink to="/my-profile" className="hover:text-blue-200">
              Profile
            </NavLink>
          )}

          {user && user.role === "admin" && (
            <>
              <li className="font-semibold border-l border-gray-300 pl-4 ml-4">Admin Panel</li>
              <NavLink to="/dashboard" className="hover:text-blue-200">Dashboard</NavLink>
              <NavLink to="/admin/appointments" className="hover:text-blue-200">Appointments</NavLink>
              <NavLink to="/admin/add-doctor" className="hover:text-blue-200">Add Doctor</NavLink>
              <NavLink to="/admin/doctors" className="hover:text-blue-200">Doctors List</NavLink>
              <NavLink to="/admin/patients" className="hover:text-blue-200">Patients</NavLink>
            </>
          )}

          {!user && (
            <button
              onClick={() => navigate("/login")}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition duration-300"
            >
              Login / Sign Up
            </button>
          )}
        </ul>

        {/* Mobile Menu */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setShowMenu(!showMenu)} className="p-2 rounded-md">
            <span className="text-white text-2xl">&#9776;</span>
          </button>
        </div>
      </div>

      {showMenu && (
        <div className="md:hidden bg-white shadow-md">
          <ul className="flex flex-col gap-3 px-6 py-4 font-medium text-gray-700">
            {navLinks.map(link => (
              <li key={link.name} onClick={() => setShowMenu(false)}>
                <NavLink to={link.path} className="block py-2 hover:text-blue-600">{link.name}</NavLink>
              </li>
            ))}

            {user && user.role !== "admin" && (
              <>
                <li onClick={() => { navigate("/my-profile"); setShowMenu(false); }} className="py-2 hover:text-blue-600">Profile</li>
                <li onClick={() => { navigate("/my-appointments"); setShowMenu(false); }} className="py-2 hover:text-blue-600">My Appointments</li>
                <li onClick={() => { logout(); setShowMenu(false); }} className="py-2 hover:text-red-600">Logout</li>
              </>
            )}

            {user && user.role === "admin" && (
              <>
                <li className="font-semibold py-2 border-t border-gray-300 mt-2">Admin Panel</li>
                <li onClick={() => { navigate("/dashboard"); setShowMenu(false); }} className="py-2 hover:text-blue-600">Dashboard</li>
                <li onClick={() => { navigate("/admin/appointments"); setShowMenu(false); }} className="py-2 hover:text-blue-600">Appointments</li>
                <li onClick={() => { navigate("/admin/add-doctor"); setShowMenu(false); }} className="py-2 hover:text-blue-600">Add Doctor</li>
                <li onClick={() => { navigate("/admin/doctors"); setShowMenu(false); }} className="py-2 hover:text-blue-600">Doctors List</li>
                <li onClick={() => { navigate("/admin/patients"); setShowMenu(false); }} className="py-2 hover:text-blue-600">Patients</li>
                <li onClick={() => { logout(); setShowMenu(false); }} className="py-2 hover:text-red-600">Logout</li>
              </>
            )}

            {!user && (
              <li onClick={() => { navigate("/login"); setShowMenu(false); }} className="py-2 hover:text-blue-600">
                Login / Sign Up
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
