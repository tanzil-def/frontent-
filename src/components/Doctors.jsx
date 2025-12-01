import { useNavigate } from "react-router-dom";
import { useState, useMemo } from "react";

const Doctors = ({ doctors }) => {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [specialization, setSpecialization] = useState("all");
  const [page, setPage] = useState(1);

  const perPage = 8;

  // All available specialties
  const allSpecialties = ["all", ...new Set(doctors.map((d) => d.specialization))];

  // Filter + Search + Pagination
  const filteredDoctors = useMemo(() => {
    let list = doctors;

    if (specialization !== "all") {
      list = list.filter((d) => d.specialization === specialization);
    }

    if (search.trim() !== "") {
      list = list.filter((d) =>
        d.name.toLowerCase().includes(search.toLowerCase())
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
    <div className="flex flex-col items-center gap-4 my-16 text-gray-900 md:mx-10">

      {/* Heading */}
      <h1 className="text-3xl font-medium">Doctors</h1>
      <p className="sm:w-1/3 text-center text-sm">
        Browse our most trusted doctors.
      </p>

      {/* Search + Filter */}
      <div className="flex gap-4 my-4 flex-wrap justify-center">
        <input
          type="text"
          placeholder="Search doctor..."
          className="border px-4 py-2 rounded-lg"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          className="border px-4 py-2 rounded-lg"
          value={specialization}
          onChange={(e) => {
            setSpecialization(e.target.value);
            setPage(1);
          }}
        >
          {allSpecialties.map((sp, idx) => (
            <option key={idx} value={sp}>
              {sp === "all" ? "All Specialties" : sp}
            </option>
          ))}
        </select>
      </div>

      {/* Doctors Grid */}
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 px-3 sm:px-0">
        {paginatedDoctors.map((item) => (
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
              src={item.photo_url || "/default-doctor.png"}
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

      {/* Pagination */}
      <div className="flex gap-3 mt-6">
        <button
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
          className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
        >
          Prev
        </button>

        <span className="px-4 py-2 font-medium">
          Page {page} of {totalPages}
        </span>

        <button
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
          className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Doctors;
