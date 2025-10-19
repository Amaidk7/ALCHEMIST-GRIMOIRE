const express = require('express');
const {
  getAllMedicines,
  getMedicineById,
  createMedicine,
  updateMedicine,
  deleteMedicine,
} = require('../controllers/medicineController');
const { protect } = require('../middleware/auth');
const { validateMedicine, handleValidationErrors } = require('../middleware/validation');

const router = express.Router();

// Protect all routes
router.use(protect);

// Routes
router.route('/')
  .get(getAllMedicines)
  .post(validateMedicine, handleValidationErrors, createMedicine);

router.route('/:id')
  .get(getMedicineById)
  .put(validateMedicine, handleValidationErrors, updateMedicine)
  .delete(deleteMedicine);

module.exports = router;