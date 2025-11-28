// src/components/Banner.jsx
import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Banner = () => {
  const navigate = useNavigate();

  return (
    <div className="relative bg-gradient-to-r from-blue-500 to-indigo-600 rounded-xl my-20 overflow-hidden md:flex md:items-center md:justify-between">
      {/* Left side: Text & Button */}
      <div className="md:flex-1 px-6 sm:px-10 md:px-14 py-10 md:py-16 lg:py-24 z-10 relative">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
          Book Appointment <br />{" "}
          <span className="mt-4 block text-yellow-200">
            With 100% Trusted Doctors
          </span>{" "}
        </h1>
        <button
          onClick={() => {
            navigate("/login");
            scrollTo(0, 0);
          }}
          className="mt-8 bg-white text-blue-700 font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-300"
        >
          Create Account
        </button>
      </div>

      {/* Right side: Image */}
      <div className="hidden md:block md:flex-1 relative">
        <div className="absolute -right-10 -bottom-10 w-[380px] md:w-[450px] lg:w-[500px]">
          <img
            src={assets.appointment_img}
            alt="Doctor Appointment"
            className="w-full h-auto object-contain"
          />
        </div>
      </div>

      {/* Decorative overlay shape */}
      <div className="absolute -top-20 -left-20 w-72 h-72 bg-yellow-300 opacity-20 rounded-full mix-blend-multiply"></div>
      <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-pink-400 opacity-20 rounded-full mix-blend-multiply"></div>
    </div>
  );
};

export default Banner;
