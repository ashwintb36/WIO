// Use a single, consistent name for the import
const BookingDetail = require('../models/Bookdetailsmodel');

// Save (Create)
const savedata = async (req, res) => {
    try {
        // Use the correct variable name: BookingDetail
        const form = new BookingDetail(req.body);
        await form.save();
        res.status(201).json(form);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// View all
const viewdata = async (req, res) => {
    try {
        // Use the correct variable name: BookingDetail
        const forms = await BookingDetail.find();
        res.status(200).json(forms);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// View single
const viewdatabyid = async (req, res) => {
    try {
        // Use the correct variable name: BookingDetail
        const form = await BookingDetail.findById(req.params.id);
        res.status(200).json(form);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Edit (Update)
const editdata = async (req, res) => {
    try {
        // Use the correct variable name: BookingDetail
        const updated = await BookingDetail.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.status(200).json(updated);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete
const deletedata = async (req, res) => {
    try {
        // Use the correct variable name: BookingDetail
        await BookingDetail.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { savedata, viewdata, viewdatabyid, editdata, deletedata };