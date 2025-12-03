import { Route, Routes } from "react-router-dom";
import { useContext } from "react";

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
import AddDoctor from "./pages/Admin/AddDoctor";
import AllAppointments from "./pages/Admin/AllAppointments";
import DoctorsList from "./pages/Admin/DoctorsList";
import Patients from "./pages/Admin/Patients";

import ProtectedRoute from "./components/ProtectedRoute";
import { AppContext } from "./context/AppContext";

const App = () => {
  const { user } = useContext(AppContext);

  return (
    <div className="mx-4 sm:mx-[10%] pt-20 min-h-screen flex flex-col">
      {/* Navbar Fixed Top Spacing */}
      <Navbar />

      {/* All Pages */}
      <div className="flex-grow">
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/doctors/:specialty" element={<Doctors />} />
          <Route path="/login" element={<Login />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />

          {/* User Protected Routes */}
          <Route
            path="/my-profile"
            element={
              <ProtectedRoute user={user}>
                <MyProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/my-appointments"
            element={
              <ProtectedRoute user={user}>
                <MyAppointments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/appointment/:docId"
            element={
              <ProtectedRoute user={user}>
                <Appointment />
              </ProtectedRoute>
            }
          />

          {/* Admin Protected */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute user={user} role="admin">
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/appointments"
            element={
              <ProtectedRoute user={user} role="admin">
                <AllAppointments />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/add-doctor"
            element={
              <ProtectedRoute user={user} role="admin">
                <AddDoctor />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/doctors"
            element={
              <ProtectedRoute user={user} role="admin">
                <DoctorsList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/patients"
            element={
              <ProtectedRoute user={user} role="admin">
                <Patients />
              </ProtectedRoute>
            }
          />
        </Routes>
      </div>

      {/* Global Footer (Only 1 Time Show) */}
      <Footer />
    </div>
  );
};

export default App;
