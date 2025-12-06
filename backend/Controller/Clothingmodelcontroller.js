const Clothing = require('../Model/Clothingmodel');

// ... (createClothingItem and getClothingItems functions remain the same)
// Create new clothing item with image upload
exports.createClothingItem = async (req, res) => {
    try {
        const newItemData = { ...req.body };
        if (req.file) {
            newItemData.cloth_image = `/${req.file.path.replace(/\\/g, "/")}`;
        }
        const newItem = new Clothing(newItemData);
        await newItem.save();
        res.status(201).json(newItem);
    } catch (err) {
        console.error("Error creating clothing item:", err);
        res.status(500).json({ error: err.message });
    }
};

// --- START: MODIFIED UPDATE FUNCTION ---
// Update a clothing item, but only if it is not currently 'Booked'
exports.updateClothingItem = async (req, res) => {
    try {
        // First, find the item to check its status
        const itemToUpdate = await Clothing.findById(req.params.id);

        if (!itemToUpdate) {
            return res.status(404).json({ message: 'Clothing item not found.' });
        }

        // SECURITY CHECK: If the item is booked, prevent any updates.
        if (itemToUpdate.cloth_status === 'Booked') {
            return res.status(400).json({ message: 'Cannot edit an item that is currently booked.' });
        }

        const updateData = { ...req.body };
        if (req.file) {
            updateData.cloth_image = `/${req.file.path.replace(/\\/g, "/")}`;
        }
        
        const updatedItem = await Clothing.findByIdAndUpdate(req.params.id, updateData, { new: true });
        res.status(200).json(updatedItem);
    } catch (err) {
        console.error("Error updating clothing item:", err);
        res.status(500).json({ error: err.message });
    }
};
// --- END: MODIFIED UPDATE FUNCTION ---


// Get all clothing items
exports.getClothingItems = async (req, res) => {
    try {
        const items = await Clothing.find();
        res.status(200).json(items);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// --- START: MODIFIED DELETE FUNCTION ---
// Delete a clothing item, but only if it is not currently 'Booked'
exports.deleteClothingItem = async (req, res) => {
    try {
        // First, find the item to check its status
        const itemToDelete = await Clothing.findById(req.params.id);

        if (!itemToDelete) {
            return res.status(404).json({ message: 'Clothing item not found.' });
        }

        // SECURITY CHECK: If the item is booked, prevent deletion.
        if (itemToDelete.cloth_status === 'Booked') {
            return res.status(400).json({ message: 'Cannot delete an item that is currently booked.' });
        }

        await Clothing.findByIdAndDelete(req.params.id);
        res.status(200).json({ message: 'Clothing item deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
// --- END: MODIFIED DELETE FUNCTION ---

