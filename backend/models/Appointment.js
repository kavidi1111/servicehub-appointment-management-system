
const mongoose = require('mongoose')

const appointmentSchema = new mongoose.Schema(
  {
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Business',
      required: true
    },

    service: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Service',
      required: true
    },

    staff: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Staff',
      default: null
    },

    appointmentDate: {
      type: Date,
      required: [true, 'Appointment date is required']
    },

    startTime: {
      type: String,
      required: [true, 'Start time is required']
    },

    endTime: {
      type: String,
      required: [true, 'End time is required']
    },

    status: {
      type: String,
      enum: ['pending', 'confirmed', 'completed', 'cancelled'],
      default: 'pending'
    },

    notes: {
      type: String,
      trim: true,
      default: ''
    }
  },
  {
    timestamps: true
  }
)

const Appointment = mongoose.model('Appointment', appointmentSchema)

module.exports = Appointment
