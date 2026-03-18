const express = require('express');
const router = express.Router();
const Event = require('../models/Event');

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.json(events);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get single event
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }
    res.json(event);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Seed events (run once to populate database)
router.post('/seed', async (req, res) => {
  try {
    await Event.deleteMany({}); // Clear existing events

    const events = [
      {
        name: "24 HOUR HACKATHON – HORCRUX",
        info: "A 24-hour hackathon to develop simple yet fun magical games for children.",
        date: "October 24th - 25th, 2025",
        duration: "5 pm, October 24th – 5 pm, October 25th",
        venue: "MRD Auditorium, RR Campus",
        fee: 150,
        eligibility: "2nd year and above",
        seats: { available: 25, total: 50 },
        club: "HackerSpace",
        category: "hackathon",
        image: "🎮"
      },
      {
        name: "GRADIENT ASCENT",
        info: "24-hour hackathon to develop creative solutions for development of AI.",
        date: "October 30th - 31st, 2025",
        duration: "5 pm, October 30th – 5 pm, October 31st",
        venue: "MRD Auditorium, EC Campus",
        fee: 150,
        eligibility: "1st year and above",
        seats: { available: 30, total: 50 },
        club: "NeuralHive",
        category: "hackathon",
        image: "🤖"
      },
      {
        name: "INTO THE MATHVERSE",
        info: "Workshop by Mathworks on MATLAB.",
        date: "November 12th, 2025",
        duration: "2 pm - 5 pm",
        venue: "Seminar Hall – 2, EC Campus",
        fee: 0,
        eligibility: "1st year and above",
        seats: { available: 40, total: 120 },
        club: "Quantamania",
        category: "workshop",
        image: "📊"
      },
      {
        name: "IEEE X LAYER8 CTF HACKATHON",
        info: "Solve brain-rotting CTF puzzles for 24 hours.",
        date: "October 12th - 13th, 2025",
        duration: "5 pm, October 12th – 5 pm, October 13th",
        venue: "MRD Auditorium, EC Campus",
        fee: 150,
        eligibility: "1st year and above",
        seats: { available: 45, total: 50 },
        club: "IEEE and LAYER8",
        category: "hackathon",
        image: "🔐"
      },
      {
        name: "Z-AXIS",
        info: "Workshop by Parallax on using Blender.",
        date: "November 20th, 2025",
        duration: "2 pm - 5 pm",
        venue: "Seminar Hall – 1, EC Campus",
        fee: 0,
        eligibility: "1st year and above",
        seats: { available: 30, total: 120 },
        club: "Parallax",
        category: "workshop",
        image: "🎨"
      },
      {
        name: "UTSAVA",
        info: "Celebrating Kannada Rajyotsava.",
        date: "November 5th, 2025",
        duration: "2 pm - 6 pm",
        venue: "MRD Auditorium, EC Campus",
        fee: 0,
        eligibility: "1st year and above",
        seats: { available: 200, total: 500 },
        club: "Kannada Koota",
        category: "cultural",
        image: "🎭"
      },
      {
        name: "OPEN-MIC",
        info: "Showcase your vocals and win exciting prizes.",
        date: "November 15th, 2025",
        duration: "2 pm - 5 pm",
        venue: "Seminar Hall – 1, EC Campus",
        fee: 0,
        eligibility: "1st year and above",
        seats: { available: 30, total: 120 },
        club: "Cleffhangers",
        category: "cultural",
        image: "🎤"
      },
      {
        name: "REINFORCE",
        info: "Workshop on reinforcement learning.",
        date: "November 25th, 2025",
        duration: "2 pm - 5 pm",
        venue: "Seminar Hall – 4, EC Campus",
        fee: 0,
        eligibility: "2nd year and above",
        seats: { available: 50, total: 120 },
        club: "NeuralHive",
        category: "workshop",
        image: "🧠"
      },
      {
        name: "DIL SE DIWALI",
        info: "Extravagant celebration of Diwali.",
        date: "November 2nd, 2025",
        duration: "2 pm - 6 pm",
        venue: "MRD Auditorium, EC Campus",
        fee: 50,
        eligibility: "1st year and above",
        seats: { available: 300, total: 500 },
        club: "Terpsichore",
        category: "cultural",
        image: "🪔"
      },
      {
        name: "PULL, PUSH, FORK",
        info: "Workshop on using GitHub.",
        date: "November 30th, 2025",
        duration: "2 pm - 5 pm",
        venue: "Seminar Hall – 2, EC Campus",
        fee: 0,
        eligibility: "1st year and above",
        seats: { available: 100, total: 120 },
        club: "ACM",
        category: "workshop",
        image: "💻"
      }
    ];

    await Event.insertMany(events);
    res.json({ message: 'Events seeded successfully', count: events.length });
  } catch (error) {
    res.status(500).json({ message: 'Error seeding events', error: error.message });
  }
});

module.exports = router;