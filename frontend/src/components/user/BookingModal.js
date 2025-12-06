import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function BookingModal({ item, onClose }) {
  const [startDate, setStartDate]       = useState('');
  const [endDate, setEndDate]         = useState('');
  const [totalPrice, setTotalPrice]   = useState(0);
  const [error, setError]             = useState('');
  const navigate                      = useNavigate();

  // --- START: Define the base API URL ---
  const API_BASE_URL = process.env.REACT_APP_API_URL;
  // --- END: Define the base API URL ---

  const handleDateChange = (start, end) => {
    setStartDate(start);
    setEndDate(end);

    if (start && end) {
      const date1 = new Date(start);
      const date2 = new Date(end);
      if (date2 > date1) {
        const timeDiff = date2.getTime() - date1.getTime();
        const dayDiff  = Math.ceil(timeDiff / (1000 * 3600 * 24));
        setTotalPrice(dayDiff * item.cloth_rate);
        setError('');
      } else {
        setError('End date must be after the start date.');
        setTotalPrice(0);
      }
    }
  };

  const handleBookingSubmit = async () => {
    if (!startDate || !endDate || totalPrice <= 0) {
      setError('Please select valid start and end dates.');
      return;
    }

    const bookingData = {
      user: localStorage.getItem('userId'),
      clothingItem: item._id,
      rentalStartDate: startDate,
      rentalEndDate: endDate,
      totalPrice: totalPrice,
      status: 'Booked',
    };

    try {
      await axios.post(`${API_BASE_URL}/bookings`, bookingData);
      alert('Booking successful! You can view your order in "My Bookings".');
      navigate('/user/mybookings');
    } catch (err) {
      console.error("Booking failed:", err);
      setError('Failed to create booking. Please try again.');
    }
  };
  
  const today = new Date().toISOString().split('T')[0];

  // --- START: Construct the full image URL ---
  const imageUrl = `${API_BASE_URL}${item.cloth_image}`;
  // --- END: Construct the full image URL ---

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem'}}>
          <h2 className="modal-title">{item.cloth_name}</h2>
          <button onClick={onClose} style={{background: 'none', border: 'none', color: '#a1a1aa', fontSize: '2rem', cursor: 'pointer'}}>&times;</button>
        </div>

        {/* --- Use the full `imageUrl` here --- */}
        <img src={imageUrl} alt={item.cloth_name} className="w-full h-64 object-cover rounded-lg mb-4" />
        
        <div>
            <p className="text-gray-400">{item.category}</p>
            <p className="text-lg font-semibold mt-1">₹{item.cloth_rate} / day</p>
        </div>

        <hr style={{margin: '1.5rem 0', borderColor: '#2d2d2d'}} />

        <div>
          <h4 className="font-semibold mb-4">Select Rental Dates</h4>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="start-date" className="block text-sm text-gray-400 mb-1">Start Date</label>
              <input type="date" id="start-date" min={today} value={startDate} onChange={(e) => handleDateChange(e.target.value, endDate)} className="modal-input"/>
            </div>
            <div>
              <label htmlFor="end-date" className="block text-sm text-gray-400 mb-1">End Date</label>
              <input type="date" id="end-date" min={startDate || today} value={endDate} onChange={(e) => handleDateChange(startDate, e.target.value)} className="modal-input"/>
            </div>
          </div>
        </div>
        
        {error && <p className="text-red-500 text-sm mt-4 text-center">{error}</p>}

        <div className="mt-6 bg-[#2d2d2d] p-4 rounded-lg text-center">
            <p className="text-gray-400">Total Rental Price</p>
            <p className="text-3xl font-bold">₹{totalPrice}</p>
        </div>

        <div className="modal-actions mt-6">
          <button onClick={onClose} className="cancel-button">Cancel</button>
          <button onClick={handleBookingSubmit} className="primary-button w-full">Confirm Booking</button>
        </div>
      </div>
    </div>
  );
}

export default BookingModal;
