const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

// Import routes
const userRoute = require('./Route/userRoutes');
const clothingRoute = require('./Route/Cothingmodelroutes');
const bookingRoute = require('./Route/Bookingmodelroutes');

const app = express();
const port = 3003;

// Middleware
app.use(cors());
app.use(express.json());

// --- START: KEY CORRECTION ---
// We will now serve the uploads folder from the /api/uploads route
// This makes the image URLs consistent with the rest of the API
app.use('/api/uploads', express.static(path.join(__dirname, 'uploads')));
// --- END: KEY CORRECTION ---


// Database Connection
const dbURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/clothing_rental';
mongoose.connect(dbURI)
 .then(() => console.log(' Connected to MongoDB'))
 .catch((err) => console.error(' Error connecting to MongoDB:', err));

// API Routes
app.use('/api/users', userRoute);
app.use('/api/clothing', clothingRoute);
app.use('/api/bookings', bookingRoute);

// Start the server
app.listen(port, () => {
    console.log(` Server is running on http://localhost:${port}`);
});
