import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './User.css'; // Use the shared user styles

const UserDashboard = () => {
  const [userBookingCount, setUserBookingCount] = useState(0);
  const userId = localStorage.getItem('userId'); // Get the logged-in user's ID

  useEffect(() => {
    // Only fetch data if a userId is found in local storage
    if (userId) {
      const fetchUserBookings = async () => {
        try {
          // Use the specific endpoint to get bookings for this user
          const response = await axios.get(`${process.env.REACT_APP_API_URL}/bookings/user/${userId}`);
          setUserBookingCount(response.data.length); // Set the count of their bookings
        } catch (error) {
          console.error("Failed to fetch user bookings:", error);
        }
      };
      fetchUserBookings();
    }
  }, [userId]); // The dependency array ensures this runs when the component loads

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Dashboard</h1>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-card">
          <h2 className="dashboard-card-title">
            <i className="fa fa-bookmark"></i>
            My Bookings
          </h2>
          <p className="dashboard-card-value">{userBookingCount}</p>
        </div>
        {/* You can add more user-specific cards here in the future */}
      </div>
    </div>
  );
}

export default UserDashboard;

