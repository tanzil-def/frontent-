import { useEffect, useState, useContext } from "react";
import Header from "../components/Header";
import SpecialtyMenu from "../components/SpecialtyMenu";
import TopDoctors from "../components/TopDoctors";
import Banner from "../components/Banner";
import { AppContext } from "../context/AppContext";

const Home = () => {
  const { token } = useContext(AppContext);

  const [doctors, setDoctors] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [user, setUser] = useState(null);
  const [appointments, setAppointments] = useState([]);

  const BASE_URL = "http://127.0.0.1:8000";


  // Fetch Doctors
  const fetchDoctors = async () => {
    try {
      const res = await fetch(`${BASE_URL}/doctors/?skip=0&limit=100`);
      const data = await res.json();

      // FIX: Full image URL
      const fixedDoctors = data.map((doc) => ({
        ...doc,
        photo_url: doc.photo_url
          ? `${BASE_URL}/${doc.photo_url}`
          : "/default-doctor.png",
      }));

      setDoctors(fixedDoctors);

      // Extract specialties
      const specialtyList = [...new Set(data.map((doc) => doc.specialization))];
      setSpecialties(specialtyList);
    } catch (error) {
      console.error("Error fetching doctors:", error);
    }
  };

  // Fetch User
  const fetchUser = async () => {
    if (!token) return;
    try {
      const res = await fetch(`${BASE_URL}/users/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setUser(data);
    } catch (error) {
      console.error("User fetch failed:", error);
    }
  };

  // Fetch Appointments
  const fetchAppointments = async () => {
    if (!token) return;

    try {
      const res = await fetch(`${BASE_URL}/appointments`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setAppointments(data);
    } catch (error) {
      console.error("Appointments fetch failed:", error);
    }
  };

  useEffect(() => {
    fetchDoctors();
    fetchUser();
    fetchAppointments();
  }, []);

  return (
    <>
      <Header user={user} />

      <SpecialtyMenu specialties={specialties} />

      <TopDoctors doctors={doctors} />

      <Banner />
    </>
  );
};

export default Home;
