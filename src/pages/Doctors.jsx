import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { Search, User, CalendarCheck } from "lucide-react"; // Importing professional icons

const Doctors = () => {
  const { specialty } = useParams();
  const navigate = useNavigate();
  // Assuming doctors structure has photo_url and specialization
  const { doctors, loadingDoctors } = useContext(AppContext); 

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);
  const [page, setPage] = useState(1);
  const perPage = 9; // Display 9 doctors per page

  // 🔥 Backend main URL
  const BASE_URL = "http://127.0.0.1:8000";
  const DEFAULT_PHOTO = "/default-doctor.png"; // Fallback photo

  // --- Filtering Logic ---
  const applyFilter = () => {
    let filtered = doctors;

    // Filter via category/specialty (URL param)
    if (specialty) {
      filtered = filtered.filter(
        (doc) =>
          doc?.specialization?.toLowerCase() === specialty.toLowerCase()
      );
    }

    // Search filter (name or specialization)
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(
        (doc) =>
          doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredDoctors(filtered);
    setPage(1); // Reset to page 1 on new filter/search
  };

  useEffect(() => {
    if (!loadingDoctors && doctors) {
        applyFilter();
    }
  }, [doctors, specialty, searchTerm, loadingDoctors]);

  // --- Pagination Logic ---
  const totalPages = Math.ceil(filteredDoctors.length / perPage);

  const paginatedDoctors = filteredDoctors.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const renderPagination = () => {
    if (totalPages <= 1) return null;
    
    return (
        <div className="flex justify-center gap-2 mt-8">
            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index}
                onClick={() => setPage(index + 1)}
                className={`w-10 h-10 flex items-center justify-center text-sm font-semibold rounded-lg 
                            ${page === index + 1 ? 'bg-blue-600 text-white shadow-md' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}
                            transition duration-150`}
              >
                {index + 1}
              </button>
            ))}
        </div>
    );
  };
  // --- End Pagination Logic ---


  if (loadingDoctors)
    return <p className="text-center mt-20 text-xl text-blue-600">Loading doctors...</p>;

  return (
    <div className="pt-24 pb-16 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Search */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
            <h1 className="text-3xl md:text-4xl font-extrabold text-blue-800 mb-4 md:mb-0">
                {specialty ? `${specialty.toUpperCase()} Specialists` : "Browse All Doctors"}
            </h1>

            {/* Search bar (Professional) */}
            <div className="relative w-full sm:w-80">
                <input
                    type="text"
                    placeholder="Search name or specialty..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="border border-gray-300 rounded-full pl-10 pr-4 py-2 w-full shadow-sm 
                               focus:ring-blue-500 focus:border-blue-500 transition duration-150"
                />
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            </div>
        </div>


        {/* Doctor Grid (3 columns, professional cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {paginatedDoctors.length > 0 ? (
            paginatedDoctors.map((doc) => (
              <div
                key={doc.id}
                className="bg-white rounded-xl shadow-xl overflow-hidden group 
                           transition-all duration-300 transform hover:scale-[1.02]"
              >
                {/* Image Container: Aspect-Contain Image Fitting */}
                <div className="w-full bg-blue-50 aspect-[4/3] overflow-hidden">
                  <img
                    src={
                      doc.photo_url
                        ? `${BASE_URL}/${doc.photo_url}`
                        : DEFAULT_PHOTO
                    }
                    alt={doc.name}
                    // 🛑 Key Change: object-contain for full figure visibility
                    className="w-full h-full object-contain" 
                  />
                </div>

                <div className="p-5">
                  <h2 className="text-xl font-bold text-gray-900 leading-tight mb-1">{doc.name}</h2>
                  <p className="text-sm text-blue-600 font-semibold mb-3">{doc.specialization}</p>
                  
                  {/* Fee and Quick Info */}
                  <div className="flex justify-between items-center border-t border-gray-100 pt-3">
                      <p className="text-gray-700 font-bold">
                          Fee: <span className="text-green-600">${doc.consultation_fee || 50}</span>
                      </p>
                       <p className="text-sm text-gray-500">
                          {doc.experience ? `${doc.experience} Yrs Exp.` : 'Verified'}
                      </p>
                  </div>

                  {/* Action Buttons (Real Professional Look) */}
                  <div className="flex gap-3 mt-4">
                      <button
                          onClick={(e) => {
                              e.stopPropagation(); // Prevents card click
                              navigate(`/profile/${doc.id}`); // Navigate to Doctor's Profile
                          }}
                          className="flex items-center justify-center flex-1 py-2 text-sm font-semibold text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition duration-200"
                      >
                          <User className="w-4 h-4 mr-1" /> Profile
                      </button>
                      
                      <button
                          onClick={(e) => {
                              e.stopPropagation(); // Prevents card click
                              navigate(`/appointment/${doc.id}`); // Navigate to Appointment Page
                          }}
                          className="flex items-center justify-center flex-1 py-2 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 shadow-md transition duration-200"
                      >
                          <CalendarCheck className="w-4 h-4 mr-1" /> Get Appointment
                      </button>
                  </div>

                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-600 col-span-full py-10 text-xl">
              No doctors found matching your criteria.
            </p>
          )}
        </div>

        {/* Pagination */}
        {renderPagination()}

      </div>
    </div>
  );
};

export default Doctors;