// backend/routes/bookingRoutes.js

const express = require('express');
const router = express.Router();
const bookingController = require('../Controller/Bookingmodelcontroller');

// POST /api/bookings - Create a new booking
router.post('/', bookingController.createBooking);

// GET /api/bookings - Get all bookings (for admin)
router.get('/', bookingController.getAllBookings);

// GET /api/bookings/user/:userId - Get all bookings for a specific user
router.get('/user/:userId', bookingController.getUserBookings);

// PUT /api/bookings/:id - Update a booking's status
router.put('/:id', bookingController.updateBookingStatus);

// DELETE /api/bookings/:id - Delete a booking
router.delete('/:id', bookingController.deleteBooking);


module.exports = router;