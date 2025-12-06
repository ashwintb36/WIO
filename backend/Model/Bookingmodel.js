const mongoose = require('mongoose');

// Destructure Schema from mongoose directly
const { Schema } = mongoose;

const BookingSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: 'User', // This connects it to the User model
        required: true
    },
    clothingItem: {
        type: Schema.Types.ObjectId,
        ref: 'Clothing', // This connects it to the Clothing model
        required: true
    },
    rentalStartDate: {
        type: Date,
        required: true
    },
    rentalEndDate: {
        type: Date,
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        required: true,
        enum: ['Booked', 'Shipped', 'Returned', 'Cancelled'],
        default: 'Booked'
    }
}, {
    timestamps: true // Adds createdAt and updatedAt timestamps
});

// Use mongoose.model to create the model
const Booking = mongoose.model('Booking', BookingSchema);

// Use module.exports to export it
module.exports = Booking;