import { useEffect, useState, useContext } from "react";
import api from "../../services/api"; // your axios instance
import { AppContext } from "../../context/AppContext";

const DoctorsList = () => {
const { user } = useContext(AppContext);
const [doctors, setDoctors] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");

useEffect(() => {
const fetchDoctors = async () => {
try {
const res = await api.get("/doctors/?skip=0&limit=100", {
headers: {
Authorization: `Bearer ${localStorage.getItem("access_token")}`,
},
});
setDoctors(res.data);
} catch (err) {
console.error(err);
setError("Failed to load doctors");
} finally {
setLoading(false);
}
};

```
fetchDoctors();
```

}, []);

if (!user || user.role !== "admin") {
return <p className="text-red-500 mt-10 text-center">Access denied</p>;
}

return ( <div className="mt-10"> <h1 className="text-2xl font-semibold mb-6">All Doctors</h1>

```
  {loading ? (
    <p className="text-gray-500">Loading doctors...</p>
  ) : error ? (
    <p className="text-red-500">{error}</p>
  ) : (
    <div className="overflow-x-auto shadow-lg rounded-lg">
      <table className="min-w-full divide-y divide-gray-200">
        <thead className="bg-blue-900 text-white">
          <tr>
            <th className="px-6 py-3 text-left text-sm font-medium uppercase">#</th>
            <th className="px-6 py-3 text-left text-sm font-medium uppercase">Full Name</th>
            <th className="px-6 py-3 text-left text-sm font-medium uppercase">Email</th>
            <th className="px-6 py-3 text-left text-sm font-medium uppercase">Phone</th>
            <th className="px-6 py-3 text-left text-sm font-medium uppercase">Specialty</th>
            <th className="px-6 py-3 text-left text-sm font-medium uppercase">Status</th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {doctors.map((doctor, index) => (
            <tr key={doctor.id} className="hover:bg-gray-50">
              <td className="px-6 py-4 whitespace-nowrap">{index + 1}</td>
              <td className="px-6 py-4 whitespace-nowrap">{doctor.full_name}</td>
              <td className="px-6 py-4 whitespace-nowrap">{doctor.email}</td>
              <td className="px-6 py-4 whitespace-nowrap">{doctor.phone}</td>
              <td className="px-6 py-4 whitespace-nowrap">{doctor.specialty || "N/A"}</td>
              <td className="px-6 py-4 whitespace-nowrap">
                {doctor.is_active ? (
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800">
                    Active
                  </span>
                ) : (
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-red-100 text-red-800">
                    Inactive
                  </span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )}
</div>
);
};

export default DoctorsList;
