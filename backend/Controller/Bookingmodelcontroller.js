const Booking = require('../Model/Bookingmodel');
const Clothing = require('../Model/Clothingmodel'); // Make sure Clothing model is imported

// --- Create a new booking ---
exports.createBooking = async (req, res) => {
    try {
        const { clothingItem } = req.body;
        const newBooking = new Booking(req.body);
        await newBooking.save();

        await Clothing.findByIdAndUpdate(clothingItem, {
            cloth_status: 'Booked'
        });

        res.status(201).json(newBooking);
    } catch (err) {
        console.error("ERROR CREATING BOOKING:", err); 
        res.status(500).json({ message: 'Failed to create booking.', error: err.message });
    }
};

// ... (getAllBookings and getUserBookings functions remain the same)
exports.getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().populate('user', 'name email').populate('clothingItem', 'cloth_name');
        res.status(200).json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

exports.getUserBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({ user: req.params.userId }).populate('clothingItem');
        res.status(200).json(bookings);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// --- START: MODIFIED UPDATE FUNCTION ---
// Update a booking's status and sync the clothing item's status
exports.updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const bookingId = req.params.id;

        // 1. Update the booking's status
        const updatedBooking = await Booking.findByIdAndUpdate(
            bookingId, 
            { status }, 
            { new: true }
        );

        if (!updatedBooking) {
            return res.status(404).json({ message: "Booking not found." });
        }

        // 2. If the booking is marked as 'Returned', update the cloth's status to 'Available'
        if (status === 'Returned') {
            await Clothing.findByIdAndUpdate(updatedBooking.clothingItem, {
                cloth_status: 'Available'
            });
        }
        
        // 3. If the booking is 'Cancelled', also make the cloth 'Available' again
        if (status === 'Cancelled') {
             await Clothing.findByIdAndUpdate(updatedBooking.clothingItem, {
                cloth_status: 'Available'
            });
        }

        res.status(200).json(updatedBooking);
    } catch (err) {
        console.error("Error updating booking status:", err);
        res.status(500).json({ error: err.message });
    }
};
// --- END: MODIFIED UPDATE FUNCTION ---


// --- Delete a booking ---
exports.deleteBooking = async (req, res) => {
    try {
        // Find the booking to get the clothing item ID before deleting
        const booking = await Booking.findById(req.params.id);
        if (booking) {
            // Make the cloth available again when a booking is deleted
            await Clothing.findByIdAndUpdate(booking.clothingItem, { cloth_status: 'Available' });
        }
        await Booking.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Booking deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

