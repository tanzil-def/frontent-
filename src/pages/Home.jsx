import { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import Doctors from "../components/Doctors";
// import Banner from "../components/Banner";
import { AppContext } from "../context/AppContext";

const Home = () => {
  const { token } = useContext(AppContext);

  const [doctors, setDoctors] = useState([]);
  const [user, setUser] = useState(null);

  const BASE_URL = "http://127.0.0.1:8000";

  // Fetch Doctors
  const fetchDoctors = async () => {
    try {
      const res = await fetch(`${BASE_URL}/doctors/?skip=0&limit=100`);
      const data = await res.json();

      // Fix photo URLs
      const fixedDoctors = data.map((doc) => ({
        ...doc,
        photo_url: doc.photo_url
          ? `${BASE_URL}/${doc.photo_url}`
          : "/default-doctor.png",
      }));
      setDoctors(fixedDoctors);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  // Fetch User Info
  const fetchUser = async () => {
    if (!token) return;
    try {
      const res = await fetch(`${BASE_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUser(data);
    } catch (error) {
      console.error("Error fetching user:", error);
    }
  };

  // Load on mount
  useEffect(() => {
    fetchDoctors();
    fetchUser();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* HEADER */}
      <Header user={user} />

      {/* DOCTORS LIST */}
      <div className="flex-grow">
        {doctors.length > 0 && <Doctors doctors={doctors} />}
      </div>

      {/* ❌ Banner section removed */}
    </div>
  );
};

export default Home;
