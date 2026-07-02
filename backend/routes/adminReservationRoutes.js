const express = require('express');
const router = express.Router();
const {
  getAllReservations,
  updateReservation,
  cancelAnyReservation,
} = require('../controllers/reservationController');
const { protect, authorize } = require('../middleware/authMiddleware');

router.get('/', protect, authorize('admin'), getAllReservations);
router.put('/:id', protect, authorize('admin'), updateReservation);
router.delete('/:id', protect, authorize('admin'), cancelAnyReservation);

module.exports = router;