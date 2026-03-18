const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  info: {
    type: String,
    required: true
  },
  date: {
    type: String,
    required: true
  },
  duration: {
    type: String,
    required: true
  },
  venue: {
    type: String,
    required: true
  },
  fee: {
    type: Number,
    required: true,
    default: 0
  },
  eligibility: {
    type: String,
    required: true
  },
  seats: {
    available: {
      type: Number,
      required: true
    },
    total: {
      type: Number,
      required: true
    }
  },
  club: {
    type: String,
    required: true
  },
  category: {
    type: String,
    required: true,
    enum: ['hackathon', 'workshop', 'cultural']
  },
  image: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Event', eventSchema);