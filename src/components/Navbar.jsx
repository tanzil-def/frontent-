import { NavLink, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AppContext } from "../context/AppContext";
import logoH from "../assets/logoH.png";
import { Search } from 'lucide-react'; // Importing Search icon

const Navbar = () => {
  const navigate = useNavigate();
  const { user, setUser } = useContext(AppContext);
  const [showMenu, setShowMenu] = useState(false);
  const [searchQuery, setSearchQuery] = useState(''); // State for search input

  // --- Utility Functions ---

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    navigate("/");
  };

  const getDashboardPath = (role) => {
    if (!role) return '/login'; 
    switch (role) {
      case "admin":
        return "/admin/dashboard";
      case "doctor":
        return "/doctor/profile"; 
      case "patient":
        return "/patient/dashboard"; 
      default:
        return "/my-profile";
    }
  };

  // --- Search Functionality ---
  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigates to a dedicated search results page
      navigate(`/search?q=${searchQuery.trim()}`);
    }
    // Optionally clear the input: setSearchQuery('');
  };

  // --- Main Navigation Links ---
  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Find a Doctor", path: "/doctors" },
    { name: "Specialization", path: "/Specialization" },
  ];

  return (
    <nav className="w-full bg-blue-900 shadow-xl fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16 md:h-20">
        
        {/* Logo (Left Corner) */}
        <div className="flex items-center cursor-pointer" onClick={() => navigate("/")}>
          <img src={logoH} alt="Hospital Logo" className="w-16 md:w-20" /> 
        </div>

        {/* 🛑 NEW: Search Bar (Desktop) */}
        <form onSubmit={handleSearch} className="hidden md:flex items-center mx-6 flex-grow max-w-sm">
            <div className="relative w-full">
                <input
                    type="search"
                    placeholder="Search Doctors or Departments..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full p-2 pl-4 pr-10 rounded-full text-gray-800 border border-transparent focus:border-blue-300 focus:ring-1 focus:ring-blue-300 transition duration-150 text-sm"
                />
                <button type="submit" className="absolute right-0 top-0 mt-2 mr-3 text-gray-500 hover:text-blue-600">
                    <Search className="w-5 h-5" />
                </button>
            </div>
        </form>
        {/* 🛑 END: Search Bar */}


        {/* Desktop Menu & Corner Auth Buttons (Right Side Block) */}
        <ul className="hidden md:flex items-center gap-8 font-medium text-white">
          
          {/* Main Links */}
          {navLinks.map(link => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-lg ${isActive ? "text-blue-300 font-semibold" : "hover:text-blue-200"}`
              }
            >
              {link.name}
            </NavLink>
          ))}
          
          {/* Dashboard / Profile Link (Role Based) */}
          {user && (
            <NavLink 
              to={getDashboardPath(user.role)}
              className="text-lg font-semibold text-white bg-blue-700 px-3 py-1 rounded-md hover:bg-blue-800 transition duration-300 ml-auto" 
            >
              {user.role === 'admin' ? 'Admin Dashboard' : 'Dashboard'}
            </NavLink>
          )}

          {/* Logout Button (Sits right next to Dashboard/Link) */}
          {user && (
             <button
              onClick={logout}
              className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-full font-medium transition duration-300 ml-4"
            >
              Logout
            </button>
          )}

          {/* Login/Signup Button (FAR RIGHT CORNER - if not logged in) */}
          {!user && (
            <button
              onClick={() => navigate("/login")}
              className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full font-semibold transition duration-300 shadow-md ml-auto"
            >
              Login / Sign Up
            </button>
          )}
        </ul>

        {/* Mobile Menu Toggle (Right Corner on Mobile) */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setShowMenu(!showMenu)} className="p-2 rounded-md">
            <span className="text-white text-2xl">&#9776;</span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Content (Added Mobile Search at the top) */}
      {showMenu && (
        <div className="md:hidden bg-white shadow-md absolute w-full">
           {/* 🛑 NEW: Search Bar (Mobile) */}
           <form onSubmit={handleSearch} className="p-4 border-b border-gray-100">
                <div className="relative">
                    <input
                        type="search"
                        placeholder="Search Doctors or Departments..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full p-2 pl-4 pr-10 rounded-full text-gray-800 border border-gray-300 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition duration-150 text-base"
                    />
                    <button type="submit" className="absolute right-0 top-0 mt-2 mr-3 text-gray-500">
                        <Search className="w-5 h-5" />
                    </button>
                </div>
            </form>
           {/* 🛑 END: Search Bar (Mobile) */}
           
          <ul className="flex flex-col gap-1 px-6 py-4 font-medium text-gray-700">
            {navLinks.map(link => (
              <li key={link.name} onClick={() => setShowMenu(false)}>
                <NavLink to={link.path} className="block py-2 hover:text-blue-600 text-lg">{link.name}</NavLink>
              </li>
            ))}

            {user && (
              <li onClick={() => { navigate(getDashboardPath(user.role)); setShowMenu(false); }}>
                 <NavLink 
                    to={getDashboardPath(user.role)} 
                    className="block py-2 text-blue-600 font-semibold border-t border-gray-200 mt-2"
                  >
                     {user.role === 'admin' ? 'Admin Dashboard' : 'My Dashboard'}
                 </NavLink>
              </li>
            )}
            
            {!user ? (
              <li onClick={() => { navigate("/login"); setShowMenu(false); }} className="py-2 hover:text-green-600">
                Login / Sign Up
              </li>
            ) : (
              <li onClick={() => { logout(); setShowMenu(false); }} className="py-2 hover:text-red-600">
                Logout
              </li>
            )}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;