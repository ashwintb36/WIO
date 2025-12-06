const User = require('../Model/UserModel.js');
const bcrypt = require('bcryptjs');

const registerUser = async (req, res) => {
    try {
        const { name, phonenumber, address, email, username, password } = req.body;

        // --- START: BACKEND VALIDATION ---

        // 1. Check if phone number is exactly 10 digits
        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phonenumber)) {
            return res.status(400).json({ message: 'Phone number must be exactly 10 digits.' });
        }

        // 2. Check if password is between 4 and 6 characters long
        if (password.length < 4 || password.length > 6) {
            return res.status(400).json({ message: 'Password must be between 4 and 6 characters long.' });
        }

        // --- END: BACKEND VALIDATION ---

        const userExists = await User.findOne({ $or: [{ email }, { username }] });
        if (userExists) {
            return res.status(409).json({ message: 'Email or username already exists.' });
        }
        
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = new User({ name, phonenumber, address, email, username, password: hashedPassword });
        await newUser.save();
        res.status(201).json({ message: "User registered successfully!" });

    } catch (err) {
        res.status(500).json({ message: 'Server error during registration.', error: err.message });
    }
};

const loginUser = async (req, res) => {
    try {
        const { username, password } = req.body;
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: 'Invalid username or password.' });
        }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid username or password.' });
        }
        res.status(200).json({
            message: "Login successful!",
            userId: user._id,
            username: user.username,
            usertype: user.usertype
        });
    } catch (err) {
        res.status(500).json({ message: 'Server error during login.', error: err.message });
    }
};

// ... (getAllUsers and deleteUser functions remain the same)
const getAllUsers = async (req, res) => {
    try {
        const users = await User.find({ usertype: 'user' }).select('-password');
        res.status(200).json(users);
    } catch (err) {
        res.status(500).json({ message: 'Server error while fetching users.', error: err.message });
    }
};

const deleteUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        if (!user) { return res.status(404).json({ message: 'User not found.' }); }
        if (user.usertype === 'admin') { return res.status(400).json({ message: 'Cannot delete an admin account.' });}
        await User.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'User removed successfully.' });
    } catch (err) {
        res.status(500).json({ message: 'Server error while deleting user.', error: err.message });
    }
};


module.exports = { registerUser, loginUser, getAllUsers, deleteUser };

