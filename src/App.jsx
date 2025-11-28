import { Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Doctors from "./pages/Doctors";
import Login from "./pages/Login";
import About from "./pages/About";
import Contact from "./pages/Contact";
import MyProfile from "./pages/MyProfile";
import MyAppointments from "./pages/MyAppointments";
import Appointment from "./pages/Appointment";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Dashboard from "./pages/Admin/Dashboard";
// Placeholder pages
import Appointments from "./pages/Admin/Placeholder";
import AddDoctor from "./pages/Admin/Placeholder";
import DoctorsList from "./pages/Admin/Placeholder";
import Patients from "./pages/Admin/Placeholder";

const App = () => {
  return (
    <div className="mx-4 sm:mx-[10%]">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="/doctors/:specialty" element={<Doctors />} />
        <Route path="/login" element={<Login />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/my-profile" element={<MyProfile />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
        <Route path="/appointment/:docId" element={<Appointment />} />

        {/* Admin Dashboard */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/admin/appointments" element={<Appointments />} />
        <Route path="/admin/add-doctor" element={<AddDoctor />} />
        <Route path="/admin/doctors" element={<DoctorsList />} />
        <Route path="/admin/patients" element={<Patients />} />
      </Routes>

      <Footer />
    </div>
  );
};

export default App;
