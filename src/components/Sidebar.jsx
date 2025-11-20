import React from "react";
import { Link } from "react-router-dom";
import { FaHome, FaUserMd, FaList, FaPlus, FaCalendarAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-6 space-y-6">
      <h2 className="text-2xl font-bold">Admin Panel</h2>

      <ul className="space-y-4">

        <li>
          <Link to="/admin/dashboard" className="flex items-center gap-3 hover:text-blue-400">
            <FaHome size={20} />
            <span>Dashboard</span>
          </Link>
        </li>

        <li>
          <Link to="/admin/appointments" className="flex items-center gap-3 hover:text-blue-400">
            <FaCalendarAlt size={20} />
            <span>Appointments</span>
          </Link>
        </li>

        <li>
          <Link to="/admin/add-doctor" className="flex items-center gap-3 hover:text-blue-400">
            <FaPlus size={20} />
            <span>Add Doctor</span>
          </Link>
        </li>

        <li>
          <Link to="/admin/doctors" className="flex items-center gap-3 hover:text-blue-400">
            <FaUserMd size={20} />
            <span>Doctors List</span>
          </Link>
        </li>

        <li>
          <Link to="/admin/patients" className="flex items-center gap-3 hover:text-blue-400">
            <FaList size={20} />
            <span>Patients</span>
          </Link>
        </li>

      </ul>
    </div>
  );
};

export default Sidebar;
