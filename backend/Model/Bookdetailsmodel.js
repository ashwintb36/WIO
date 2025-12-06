import { Schema, model } from 'mongoose';

const bookingDetailSchema = new Schema({
    reg_id: {
        type: String,
        required: true
    },
    booking_details_date: {
        type: Date,
        required: true,
        default: Date.now
    },
    cloth_id: {
        type: String,
        required: true
    },
    book_date: {
        type: Date,
        required: true
    },
    book_details_status: {
        type: String,
        required: true,
        enum: ['booked', 'returned', 'cancelled'],
        default: 'booked'
    },
});

bookingDetailSchema.statics.addBooking = async function (formData) {
    const booking = new this(formData);
    return await booking.save();
};

// Corrected to use PascalCase for consistency
const BookingDetail = model('Bookingdetailmodel', bookingDetailSchema);

// Export the correctly named variable
export default BookingDetail;