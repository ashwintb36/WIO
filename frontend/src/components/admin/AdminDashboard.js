import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css'; // Use the same shared admin styles

const AdminDashboard = () => {
  const [counts, setCounts] = useState({ users: 0, clothing: 0, bookings: 0 });

  useEffect(() => {
    // Fetches all data points at the same time for efficiency
    const fetchData = async () => {
      try {
        const [usersRes, clothingRes, bookingsRes] = await Promise.all([
          axios.get(`${process.env.REACT_APP_API_URL}/users`),
          axios.get(`${process.env.REACT_APP_API_URL}/clothing`),
          axios.get(`${process.env.REACT_APP_API_URL}/bookings`),
        ]);
        setCounts({
          users: usersRes.data.length,
          clothing: clothingRes.data.length,
          bookings: bookingsRes.data.length,
        });
      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard Overview</h1>
      </div>
      <div className="dashboard-grid">
        {/* Card for Total Users */}
        <div className="dashboard-card">
          <h2 className="dashboard-card-title"><i className="fa fa-users"></i>Total Users</h2>
          <p className="dashboard-card-value">{counts.users}</p>
        </div>
        
        {/* Card for Clothing Items */}
        <div className="dashboard-card">
          <h2 className="dashboard-card-title"><i className="fa fa-tshirt"></i>Clothing Items</h2>
          <p className="dashboard-card-value">{counts.clothing}</p>
        </div>

        {/* Card for Bookings */}
        <div className="dashboard-card">
          <h2 className="dashboard-card-title"><i className="fa fa-calendar-check"></i>Total Bookings</h2>
          <p className="dashboard-card-value">{counts.bookings}</p>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;

