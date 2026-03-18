const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Registration = require('../models/Registration');
const Event = require('../models/Event');
const User = require('../models/User');

// Register for an event
router.post('/', auth, async (req, res) => {
  try {
    const { eventId, paymentDetails } = req.body;

    // Check if event exists
    const event = await Event.findById(eventId);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if seats available
    if (event.seats.available <= 0) {
      return res.status(400).json({ message: 'No seats available' });
    }

    // Check if already registered
    const existingRegistration = await Registration.findOne({
      user: req.userId,
      event: eventId
    });

    if (existingRegistration) {
      return res.status(400).json({ message: 'Already registered for this event' });
    }

    // Create registration
    const registration = new Registration({
      user: req.userId,
      event: eventId,
      paymentStatus: 'completed',
      amountPaid: event.fee
    });

    await registration.save();

    // Update event seats
    event.seats.available -= 1;
    await event.save();

    // Update user registrations
    await User.findByIdAndUpdate(req.userId, {
      $push: { registrations: registration._id }
    });

    res.status(201).json({
      message: 'Registration successful',
      registration
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get user registrations
router.get('/my-registrations', auth, async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.userId })
      .populate('event')
      .sort({ createdAt: -1 });
    
    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;