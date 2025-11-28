import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { AppContext } from "../context/AppContext";

const Doctors = () => {
  const { specialty } = useParams();
  const navigate = useNavigate();
  const { doctors, loadingDoctors } = useContext(AppContext);

  const [searchTerm, setSearchTerm] = useState("");
  const [filteredDoctors, setFilteredDoctors] = useState([]);

  // 🔥 Backend main URL
  const BASE_URL = "http://127.0.0.1:8000";

  const applyFilter = () => {
    let filtered = doctors;

    // Filter via category/specialty
    if (specialty) {
      filtered = filtered.filter(
        (doc) =>
          doc?.specialization?.toLowerCase() === specialty.toLowerCase()
      );
    }

    // Search filter
    if (searchTerm.trim() !== "") {
      filtered = filtered.filter(
        (doc) =>
          doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          doc.specialization.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredDoctors(filtered);
  };

  useEffect(() => {
    if (!loadingDoctors) applyFilter();
  }, [doctors, specialty, searchTerm, loadingDoctors]);

  if (loadingDoctors)
    return <p className="text-center mt-10">Loading doctors...</p>;

  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-2xl font-semibold mb-4">
        {specialty ? `Doctors - ${specialty}` : "Browse Doctors"}
      </h1>

      {/* Search bar */}
      <input
        type="text"
        placeholder="Search doctor by name or specialty"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="border rounded px-3 py-2 w-full sm:w-1/3 mb-6"
      />

      {/* Doctor list */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDoctors.length > 0 ? (
          filteredDoctors.map((doc) => (
            <div
              key={doc.id}
              onClick={() => navigate(`/appointment/${doc.id}`)}
              className="border rounded-lg overflow-hidden shadow-md cursor-pointer hover:shadow-xl transition-all duration-300"
            >
              {/* 🔥 Fixed image URL */}
              <img
                src={
                  doc.photo_url
                    ? `${BASE_URL}/${doc.photo_url}`
                    : "/default-doctor.png"
                }
                alt={doc.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-4">
                <h2 className="text-lg font-semibold">{doc.name}</h2>
                <p className="text-gray-500">{doc.specialization}</p>
                <p className="text-gray-700 mt-1">
                  Fee: ${doc.consultation_fee}
                </p>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-3">
            No doctors found.
          </p>
        )}
      </div>
    </div>
  );
};

export default Doctors;
