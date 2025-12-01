import { createContext, useEffect, useState } from "react";
import api from "../services/api";

export const AppContext = createContext();

const AppContextProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [doctors, setDoctors] = useState([]);
  const [loadingDoctors, setLoadingDoctors] = useState(true);

  // Load current user from localStorage
  useEffect(() => {
    const token = localStorage.getItem("token");
    const userData = localStorage.getItem("user");
    if (token && userData) setUser(JSON.parse(userData));
  }, []);

  // Fetch doctors list
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await api.get("/doctors/?skip=0&limit=100");
        setDoctors(res.data);
      } catch (error) {
        console.error("Failed to load doctors:", error);
      } finally {
        setLoadingDoctors(false);
      }
    };
    fetchDoctors();
  }, []);

  return (
    <AppContext.Provider value={{ user, setUser, doctors, loadingDoctors }}>
      {children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;
