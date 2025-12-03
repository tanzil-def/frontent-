import { NavLink } from "react-router-dom"; // Assuming you use react-router-dom
import logoH from "../assets/logoH.png";

const Footer = () => {
  return (
    // Outer footer remains the same (w-full by default)
    <footer className="bg-gray-800 text-white mt-16 shadow-2xl">
      
      {/* 🛑 CHANGE: Removed 'max-w-7xl mx-auto' to make content full width */}
      {/* If you want the content padding to still work, ensure px is present. */}
      <div className="w-full px-6 sm:px-8 lg:px-10 py-8"> 
        
        {/* Top Grid (Made more compact, 4 columns for large screens) */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-10 text-sm border-b border-gray-700 pb-8">

          {/* 1. Logo & Description */}
          <div className="col-span-2 md:col-span-1">
            <img className="mb-4 w-28 object-contain" src={logoH} alt="Hospital Logo" />

            <p className="text-gray-300 text-sm leading-relaxed max-w-xs">
              Bringing healthcare closer to you — anytime, anywhere. 
              Book appointments and manage your medical journey effortlessly.
            </p>
          </div>

          {/* 2. Quick Links */}
          <div>
            <p className="text-base font-bold mb-4 text-white uppercase tracking-wider">Quick Links</p>
            <ul className="flex flex-col gap-2 text-gray-300">
              {/* Use NavLink for actual routing */}
              <NavLink to="/" className="hover:text-blue-400 transition duration-200">Home</NavLink>
              <NavLink to="/doctors" className="hover:text-blue-400 transition duration-200">Find a Doctor</NavLink>
              <NavLink to="/departments" className="hover:text-blue-400 transition duration-200">Departments</NavLink>
              <NavLink to="/about" className="hover:text-blue-400 transition duration-200">About Us</NavLink>
            </ul>
          </div>

          {/* 3. Resources */}
          <div>
            <p className="text-base font-bold mb-4 text-white uppercase tracking-wider">Resources</p>
            <ul className="flex flex-col gap-2 text-gray-300">
              <NavLink to="/privacy" className="hover:text-blue-400 transition duration-200">Privacy Policy</NavLink>
              <NavLink to="/terms" className="hover:text-blue-400 transition duration-200">Terms of Service</NavLink>
              <NavLink to="/faqs" className="hover:text-blue-400 transition duration-200">FAQs</NavLink>
              <NavLink to="/support" className="hover:text-blue-400 transition duration-200">Support Center</NavLink>
            </ul>
          </div>

          {/* 4. Contact */}
          <div>
            <p className="text-base font-bold mb-4 text-white uppercase tracking-wider">Get In Touch</p>
            <ul className="flex flex-col gap-2 text-gray-300">
              <li className="flex items-center gap-2">
                <span className="text-blue-400">📞</span> +880175685356
              </li>
              <li className="flex items-center gap-2">
                <span className="text-blue-400">📧</span> contact@prescripto.com
              </li>
              <li className="mt-4">
                <p className="text-xs text-gray-500">Address: Dhaka, Bangladesh</p>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar (More subtle design) */}
        <div className="pt-4">
          <p className="text-xs text-center text-gray-500">
            © 2025 Prescripto. All Rights Reserved. Designed for Health & Accessibility.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;