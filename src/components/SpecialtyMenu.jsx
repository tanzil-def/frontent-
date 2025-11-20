import { Link } from "react-router-dom";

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
              className="flex flex-col items-center min-w-[120px] p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer"
            >
              <div className="w-16 h-16 bg-gray-200 rounded-full mb-3"></div>
              <p className="font-medium text-gray-700">{item}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SpecialtyMenu;
