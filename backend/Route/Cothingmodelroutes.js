const express = require('express');
const router = express.Router();
const clothingController = require('../Controller/Clothingmodelcontroller');
const multer = require('multer');
const path = require('path');

// --- START: Multer Configuration for File Uploads ---
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // This specifies that files should be saved in the 'uploads' folder
    cb(null, 'uploads/');
  },
  filename: function (req, file, cb) {
    // This creates a unique filename to prevent overwriting files with the same name
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ storage: storage });
// --- END: Multer Configuration ---


// --- START: Updated Routes with Upload Middleware ---
// The `upload.single('cloth_image')` middleware will handle the file upload
router.post('/', upload.single('cloth_image'), clothingController.createClothingItem);
router.put('/:id', upload.single('cloth_image'), clothingController.updateClothingItem);
// --- END: Updated Routes ---


// These routes do not need file handling, so they remain the same
router.get('/', clothingController.getClothingItems);
router.delete('/:id', clothingController.deleteClothingItem);

module.exports = router;
