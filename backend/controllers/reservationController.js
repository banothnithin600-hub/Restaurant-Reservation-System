const Reservation = require('../models/Reservation');
const Table = require('../models/Table');


const createReservation = async (req, res) => {
  try {
    const { date, timeSlot, guests } = req.body;

    if (!date || !timeSlot || !guests) {
      return res.status(400).json({ message: 'Date, time slot, and guests are required' });
    }
    if (guests < 1) {
      return res.status(400).json({ message: 'Guests must be at least 1' });
    }

    
    const candidateTables = await Table.find({ capacity: { $gte: guests } }).sort({ capacity: 1 });

    if (candidateTables.length === 0) {
      return res.status(404).json({ message: 'No table exists with enough capacity for this many guests' });
    }


    const candidateTableIds = candidateTables.map((t) => t._id);

    const conflictingReservations = await Reservation.find({
      table: { $in: candidateTableIds },
      date,
      timeSlot,
      status: 'confirmed',
    }).select('table');

    const bookedTableIds = new Set(conflictingReservations.map((r) => r.table.toString()));

    
    const availableTable = candidateTables.find(
      (t) => !bookedTableIds.has(t._id.toString())
    );

    if (!availableTable) {
      return res.status(409).json({ message: 'No tables available for this date and time slot' });
    }

    
    const reservation = await Reservation.create({
      customer: req.user._id,
      table: availableTable._id,
      date,
      timeSlot,
      guests,
      status: 'confirmed',
    });

    const populated = await reservation.populate('table');
    res.status(201).json(populated);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const getMyReservations = async (req, res) => {
  try {
    const reservations = await Reservation.find({ customer: req.user._id })
      .populate('table')
      .sort({ date: 1, timeSlot: 1 });
    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const cancelMyReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);

    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    
    if (reservation.customer.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'You can only cancel your own reservations' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.status(200).json({ message: 'Reservation cancelled' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const getAllReservations = async (req, res) => {
  try {
    const filter = {};
    if (req.query.date) {
      filter.date = req.query.date;
    }

    const reservations = await Reservation.find(filter)
      .populate('customer', 'name email')
      .populate('table')
      .sort({ date: 1, timeSlot: 1 });

    res.status(200).json(reservations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const updateReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    const { date, timeSlot, guests, status } = req.body;
    if (date !== undefined) reservation.date = date;
    if (timeSlot !== undefined) reservation.timeSlot = timeSlot;
    if (guests !== undefined) reservation.guests = guests;
    if (status !== undefined) reservation.status = status;

    const updated = await reservation.save();
    res.status(200).json(updated);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};


const cancelAnyReservation = async (req, res) => {
  try {
    const reservation = await Reservation.findById(req.params.id);
    if (!reservation) {
      return res.status(404).json({ message: 'Reservation not found' });
    }

    reservation.status = 'cancelled';
    await reservation.save();

    res.status(200).json({ message: 'Reservation cancelled by admin' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  createReservation,
  getMyReservations,
  cancelMyReservation,
  getAllReservations,
  updateReservation,
  cancelAnyReservation,
};