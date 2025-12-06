const express = require('express');
const router = express.Router();
// 1. Import the new deleteUser function
const { registerUser, loginUser, getAllUsers, deleteUser } = require('../Controller/userController');

// User registration
router.post('/register', registerUser);

// User login
router.post('/login', loginUser);

// Get all users (for admin)
router.get('/', getAllUsers);

// --- START: ADD THIS NEW DELETE ROUTE ---
// @route   DELETE /api/users/:id
// @desc    Delete a user by their ID
router.delete('/:id', deleteUser);
// --- END: ADD THIS NEW DELETE ROUTE ---

module.exports = router;

