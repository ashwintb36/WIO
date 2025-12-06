import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css';

function Booking() {
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const response = await axios.get(`${process.env.REACT_APP_API_URL}/bookings`);
        setBookings(response.data);
      } catch (error) { console.error("Failed to fetch bookings:", error); }
    };
    fetchBookings();
  }, []);

  const handleUpdateStatus = async (bookingId, currentStatus) => {
    // --- START: MODIFIED LOGIC ---
    // The status will now go directly from 'Booked' to 'Returned'
    const statusCycle = { 'Booked': 'Returned', 'Returned': 'Returned' };
    const newStatus = statusCycle[currentStatus] || 'Booked';
    // --- END: MODIFIED LOGIC ---

    if (window.confirm(`Change status to "${newStatus}"?`)) {
        try {
            const res = await axios.put(`${process.env.REACT_APP_API_URL}/bookings/${bookingId}`, { status: newStatus });
            setBookings(bookings.map(b => b._id === bookingId ? res.data : b));
        } catch (error) { alert("Could not update status."); }
    }
  };
  
  return (
    <div className="w-full">
      <h1 className="text-3xl font-bold mb-6">Manage Bookings</h1>
      <div className="overflow-x-auto bg-[#1A1A1A] rounded-lg border border-[#2d2d2d]">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Customer Name</th><th>Cloth Rented</th><th>Rental Dates</th><th>Status</th><th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td className="font-semibold">{booking.user?.name || 'N/A'}</td>
                <td>{booking.clothingItem?.cloth_name || 'N/A'}</td>
                <td>{`${new Date(booking.rentalStartDate).toLocaleDateString()} to ${new Date(booking.rentalEndDate).toLocaleDateString()}`}</td>
                <td><span className={`status-badge status-${booking.status.toLowerCase()}`}>{booking.status}</span></td>
                <td className="text-center">
                    <button onClick={() => handleUpdateStatus(booking._id, booking.status)} className="action-btn" title="Mark as Returned">
                        {/* Changed icon from a truck to a checkmark */}
                        <i className="fa fa-check-circle"></i>
                    </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Booking;
