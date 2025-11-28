import { Link } from "react-router-dom";
import { FaHeartbeat, FaBrain, FaTooth, FaChild, FaStethoscope, FaUserMd, FaLungs, FaBone } from "react-icons/fa";
import { GiKidneys, GiStomach } from "react-icons/gi";

const specialtyIcons = {
  Cardiologist: <FaHeartbeat size={32} className="text-blue-600" />,
  Neurologist: <FaBrain size={32} className="text-purple-600" />,
  Dentist: <FaTooth size={32} className="text-yellow-600" />,
  Pediatrician: <FaChild size={32} className="text-pink-600" />,
  General: <FaStethoscope size={32} className="text-green-600" />,
  Surgeon: <FaUserMd size={32} className="text-red-600" />,
  Pulmonologist: <FaLungs size={32} className="text-cyan-600" />,
  Orthopedic: <FaBone size={32} className="text-gray-600" />,
  Nephrologist: <GiKidneys size={32} className="text-indigo-600" />,
  Gastroenterologist: <GiStomach size={32} className="text-orange-600" />,
};

const SpecialtyMenu = ({ specialties }) => {
  return (
    <section className="py-20 bg-gray-50" id="specialty">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl sm:text-4xl font-semibold text-gray-800 mb-3">
          Find by Specialty
        </h2>
        <p className="text-gray-600 sm:w-2/3 mx-auto mb-10">
          Browse through our trusted doctors by specialty and schedule your appointment easily.
        </p>

        <div className="flex gap-6 overflow-x-auto px-4">
          {specialties.map((item, index) => (
            <Link
              key={index}
              to={`/doctors/${item}`}
              className="flex flex-col items-center min-w-[130px] p-5 bg-white rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className="w-20 h-20 flex items-center justify-center bg-blue-50 rounded-full mb-3">
                {specialtyIcons[item] || <FaUserMd size={32} className="text-gray-500" />}
              </div>
              <p className="font-medium text-gray-800">{item}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtyMenu;
