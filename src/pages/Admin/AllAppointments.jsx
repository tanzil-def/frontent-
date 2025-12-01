import { useEffect, useState } from "react";
import axios from "axios";

// Base backend URL
const BACKEND_URL = "http://127.0.0.1:8000";

const statusColors = {
  booked: "bg-yellow-100 text-yellow-800",
  confirmed: "bg-green-100 text-green-800",
  canceled: "bg-red-100 text-red-800",
};

const AllAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterDoctor, setFilterDoctor] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/users/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setDoctors(res.data.filter(u => u.role === "doctor"));
      } catch (err) {
        console.error("Error fetching doctors:", err);
      }
    };

    const fetchAppointments = async () => {
      try {
        const res = await axios.get(`${BACKEND_URL}/appointments/`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAppointments(res.data);
      } catch (err) {
        console.error("Error fetching appointments:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctors();
    fetchAppointments();
  }, [token]);

  const filteredAppointments = appointments.filter(a => {
    return (
      (!filterDoctor || a.doctor_id === parseInt(filterDoctor)) &&
      (!filterDate || a.appointment_date === filterDate)
    );
  });

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">All Appointments</h1>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <select
          value={filterDoctor}
          onChange={(e) => setFilterDoctor(e.target.value)}
          className="border border-gray-300 rounded-md p-2 w-full sm:w-64"
        >
          <option value="">All Doctors</option>
          {doctors.map(d => (
            <option key={d.id} value={d.id}>{d.full_name}</option>
          ))}
        </select>

        <input
          type="date"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
          className="border border-gray-300 rounded-md p-2 w-full sm:w-64"
        />
      </div>

      {/* Appointments Table */}
      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase">Doctor</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase">Patient</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase">Mobile</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase">Time</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase">Fee</th>
              <th className="px-6 py-3 text-left text-sm font-medium text-gray-700 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {loading ? (
              <tr>
                <td colSpan="7" className="text-center py-10 text-gray-500">Loading appointments...</td>
              </tr>
            ) : filteredAppointments.length === 0 ? (
              <tr>
                <td colSpan="7" className="text-center py-10 text-gray-500">No appointments found.</td>
              </tr>
            ) : (
              filteredAppointments.map((a) => (
                <tr key={a.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.doctor_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.patient_name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.patient_mobile}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.appointment_date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">{a.appointment_time}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700">${a.fee}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[a.status] || "bg-gray-100 text-gray-800"}`}>
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AllAppointments;
