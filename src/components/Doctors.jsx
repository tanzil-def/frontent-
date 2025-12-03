import { useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";
import { Search, ChevronLeft, ChevronRight, Star } from "lucide-react"; 

// Mock default photo for consistency (replace with your actual default path)
const DEFAULT_PHOTO = "https://via.placeholder.com/300x200?text=Doctor+Image"; 

const Doctors = ({ doctors }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("all");
  const [page, setPage] = useState(1);

  const perPage = 8; // Items per page

  // All available specialties (Capitalized for display)
  const allSpecialties = useMemo(() => {
    const specialties = ["all", ...new Set(doctors.map((d) => d.specialization))];
    return specialties.map(sp => ({
      value: sp,
      label: sp === "all" ? "All Specialties" : sp.charAt(0).toUpperCase() + sp.slice(1),
    }));
  }, [doctors]);

  // Filter + Search + Pagination Logic
  const filteredDoctors = useMemo(() => {
    let list = doctors;

    if (specialization !== "all") {
      list = list.filter((d) => d.specialization === specialization);
    }

    if (search.trim() !== "") {
      list = list.filter((d) =>
        d.name.toLowerCase().includes(search.toLowerCase()) || 
        d.specialization.toLowerCase().includes(search.toLowerCase())
      );
    }

    return list;
  }, [doctors, search, specialization]);

  const totalPages = Math.ceil(filteredDoctors.length / perPage);

  const paginatedDoctors = filteredDoctors.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <div className="flex flex-col items-center pt-24 pb-16 bg-gray-50 min-h-screen">

      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-blue-800 mb-2">Find Your Specialist</h1>
      <p className="sm:w-2/3 text-center text-gray-600 text-md mb-8">
        Browse verified doctors by name or specialization, and book your appointment easily.
      </p>

      {/* --- Search + Filter (Professional Design) --- */}
      <div className="flex flex-col sm:flex-row gap-4 mb-12 w-full max-w-4xl px-4 md:px-0">
        
        {/* Search Input */}
        <div className="relative flex-grow">
          <input
            type="text"
            placeholder="Search doctor name or specialization..."
            className="border border-gray-300 w-full pl-4 pr-10 py-3 rounded-xl shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
        </div>

        {/* Specialty Filter Dropdown */}
        <select
          className="border border-gray-300 px-4 py-3 rounded-xl shadow-sm bg-white focus:ring-blue-500 focus:border-blue-500 appearance-none transition duration-150 sm:w-64"
          value={specialization}
          onChange={(e) => {
            setSpecialization(e.target.value);
            setPage(1);
          }}
        >
          {allSpecialties.map((sp) => (
            <option key={sp.value} value={sp.value}>
              {sp.label}
            </option>
          ))}
        </select>
      </div>
      {/* --- End Search + Filter --- */}


      {/* --- Doctors Grid (4 columns, uniform size, professional look) --- */}
      <div className="w-full max-w-7xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4">
        {paginatedDoctors.length > 0 ? (
          paginatedDoctors.map((item) => (
            <div
              key={item.id}
              onClick={() => {
                navigate(`/appointment/${item.id}`);
                window.scrollTo(0, 0); 
              }}
              className="bg-white rounded-xl shadow-lg overflow-hidden cursor-pointer 
                         hover:shadow-2xl hover:ring-2 hover:ring-blue-500 transition-all duration-300 group"
            >
              {/* Image Container: Ensures uniform size and background */}
              <div className="w-full bg-blue-50 aspect-[4/3] overflow-hidden">
                <img
                  // 🛑 CHANGE: object-cover -> object-contain to reduce zoom and show full figure
                  className="w-full h-full object-contain transform group-hover:scale-105 transition-transform duration-300"
                  src={item.photo_url || DEFAULT_PHOTO}
                  alt={item.name}
                />
              </div>

              {/* Doctor Details */}
              <div className="p-5">
                
                <p className="text-xl font-bold text-gray-900 mb-1 leading-tight">
                  {item.name}
                </p>
                <p className="text-sm text-blue-600 font-semibold mb-3">
                  {item.specialization.toUpperCase()}
                </p>

                {/* Rating/Availability */}
                <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                    <div className="flex items-center gap-1 text-yellow-500 text-sm">
                        <Star className="w-4 h-4 fill-yellow-500"/>
                        {/* Assuming doctors have a rating property (defaulting to 4.5 for mock) */}
                        <span>{item.rating ? item.rating.toFixed(1) : '4.5'}</span>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-green-600 font-medium">
                        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                        <span>Available Now</span>
                    </div>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="lg:col-span-4 text-center py-10 text-gray-600 text-lg">
            No doctors found matching your criteria. Try a different search term or specialization.
          </div>
        )}
      </div>
      {/* --- End Doctors Grid --- */}


      {/* --- Pagination (Professional Design) --- */}
      {totalPages > 1 && (
        <div className="flex items-center gap-3 mt-12">
          
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="flex items-center gap-1 px-4 py-2 text-sm font-semibold bg-white border border-gray-300 text-gray-700 rounded-full hover:bg-gray-100 disabled:opacity-50 transition duration-150"
          >
            <ChevronLeft className="w-4 h-4" />
            Prev
          </button>

          <div className="flex gap-1">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setPage(index + 1)}
                className={`w-8 h-8 flex items-center justify-center text-sm font-semibold rounded-full 
                            ${page === index + 1 ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}
              >
                {index + 1}
              </button>
            ))}
          </div>


          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="flex items-center gap-1 px-4 py-2 text-sm font-semibold bg-white border border-gray-300 text-gray-700 rounded-full hover:bg-gray-100 disabled:opacity-50 transition duration-150"
          >
            Next
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      )}
      {/* --- End Pagination --- */}
    </div>
  );
};

export default Doctors;