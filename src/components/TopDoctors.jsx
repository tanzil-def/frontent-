import { useNavigate } from "react-router-dom";

const TopDoctors = ({ doctors }) => {
  const navigate = useNavigate();
  const BASE_URL = "http://127.0.0.1:8000";

  return (
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">
      <h1 className="text-3xl font-medium">Top Doctors to Book</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Browse our most trusted and top-rated doctors.
      </p>

      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-3 sm:px-0">
        {doctors.slice(0, 8).map((item) => (
          <div
            key={item.id}
            onClick={() => {
              navigate(`/appointment/${item.id}`);
              scrollTo(0, 0);
            }}
            className="border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
          >
            <img
              className="bg-blue-50 w-full h-56 object-cover"
              src={item.photo_url ? item.photo_url : "/default-doctor.png"}
              alt={item.name}
            />

            <div className="p-4">
              <div className="flex items-center gap-2 text-sm text-green-500 pb-1">
                <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                <span>Available</span>
              </div>

              <p className="text-gray-900 text-lg font-medium">{item.name}</p>

              <p className="text-gray-600 text-sm">{item.specialization}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={() => navigate("/doctors")}
        className="bg-blue-50 text-gray-600 px-12 py-3 rounded-full mt-10 cursor-pointer hover:bg-blue-100"
      >
        More
      </button>
    </div>
  );
};

export default TopDoctors;
