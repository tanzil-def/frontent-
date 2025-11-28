import React from "react";
import AdminLayout from "../../components/AdminLayout";
import "./Dashboard.css";

const Dashboard = () => {
  const stats = {
    totalDoctors: 12,
    totalPatients: 145,
    totalAppointments: 32,
    todayAppointments: 5,
  };

  const recentAppointments = [
    { patient: "Rahim", doctor: "Dr. Karim", date: "2025-11-27", status: "Upcoming" },
    { patient: "Sadia", doctor: "Dr. Ali", date: "2025-11-26", status: "Completed" },
    { patient: "Jamil", doctor: "Dr. Shila", date: "2025-11-28", status: "Upcoming" },
  ];

  return (
    <AdminLayout>
      <h2 className="dashboard-title">Dashboard</h2>

      <div className="stats-grid">
        <div className="stat-card">
          <h4>Total Doctors</h4>
          <p>{stats.totalDoctors}</p>
        </div>

        <div className="stat-card">
          <h4>Total Patients</h4>
          <p>{stats.totalPatients}</p>
        </div>

        <div className="stat-card">
          <h4>Total Appointments</h4>
          <p>{stats.totalAppointments}</p>
        </div>

        <div className="stat-card">
          <h4>Today's Appointments</h4>
          <p>{stats.todayAppointments}</p>
        </div>
      </div>

      <h3 className="recent-title">Recent Appointments</h3>
      <table className="recent-table">
        <thead>
          <tr>
            <th>Patient</th>
            <th>Doctor</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {recentAppointments.map((item, idx) => (
            <tr key={idx}>
              <td>{item.patient}</td>
              <td>{item.doctor}</td>
              <td>{item.date}</td>
              <td>
                <span
                  className={
                    item.status === "Completed"
                      ? "status completed"
                      : "status upcoming"
                  }
                >
                  {item.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </AdminLayout>
  );
};

export default Dashboard;
