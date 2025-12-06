import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './User.css'; // Use the shared user styles

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const userId = localStorage.getItem('userId');
  // --- START: Define the base API URL ---
  const API_BASE_URL = process.env.REACT_APP_API_URL;
  // --- END: Define the base API URL ---

  useEffect(() => {
    if (userId) {
      const fetchBookings = async () => {
        try {
          const response = await axios.get(`${API_BASE_URL}/bookings/user/${userId}`);
          setBookings(response.data);
        } catch (error) {
          console.error("Failed to fetch user bookings:", error);
        } finally {
          setIsLoading(false);
        }
      };
      fetchBookings();
    } else {
      setIsLoading(false);
    }
  }, [userId, API_BASE_URL]);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">My Bookings</h1>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Image</th>
              <th>Cloth Name</th>
              <th>Rental Dates</th>
              <th>Total Price</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan="5" className="text-center">Loading...</td></tr>
            ) : bookings.length > 0 ? (
              bookings.map((booking) => {
                // --- START: Construct the full image URL ---
                const imageUrl = `${API_BASE_URL}${booking.clothingItem?.cloth_image}`;
                // --- END: Construct the full image URL ---
                return (
                  <tr key={booking._id}>
                    <td>
                      <img 
                        src={imageUrl} 
                        alt={booking.clothingItem?.cloth_name} 
                        className="table-image" 
                      />
                    </td>
                    <td className="font-semibold">{booking.clothingItem?.cloth_name || 'N/A'}</td>
                    <td>{`${new Date(booking.rentalStartDate).toLocaleDateString()} to ${new Date(booking.rentalEndDate).toLocaleDateString()}`}</td>
                    <td>₹{booking.totalPrice}</td>
                    <td>
                      <span className={`status-badge status-${booking.status.toLowerCase()}`}>
                        {booking.status}
                      </span>
                    </td>
                  </tr>
                )
              })
            ) : (
              <tr><td colSpan="5" className="text-center">You have no bookings yet.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default MyBookings;

