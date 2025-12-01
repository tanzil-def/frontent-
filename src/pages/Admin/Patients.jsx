// src/pages/Admin/Patients.jsx
import { useContext } from "react";
import { AppContext } from "../../context/AppContext";

const Patients = () => {
  const { user } = useContext(AppContext);

  if (!user || user.role !== "admin") {
    return <p className="text-red-500 mt-10 text-center">Access Denied</p>;
  }

  return (
    <div className="mt-10">
      <h1 className="text-2xl font-semibold mb-6">Patients List</h1>
      <p>Implement your patients table or data here.</p>
    </div>
  );
};

export default Patients;
