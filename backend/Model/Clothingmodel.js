const mongoose = require('mongoose');

const ClothingSchema = new mongoose.Schema({
    category: { type: String, required: true },
    cloth_name: { type: String, required: true },
    cloth_image: { type: String, required: true },
    cloth_color: { type: String, required: true },
    cloth_size: { type: String, required: true },
    description: { type: String, required: true },
    cloth_rate: { type: Number, required: true },
    cloth_status: {
        type: String,
        required: true,
        enum: ['Available', 'Booked', 'Maintenance'],
        default: 'Available'
    },
});

const Clothing = mongoose.model('Clothing', ClothingSchema);
module.exports = Clothing;