
const mongoose = require('mongoose')

const staffSchema = new mongoose.Schema(
  {
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Business',
      required: true
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },

    name: {
      type: String,
      required: [true, 'Staff name is required'],
      trim: true
    },

    email: {
      type: String,
      required: [true, 'Staff email is required'],
      lowercase: true,
      trim: true
    },

    phone: {
      type: String,
      trim: true,
      default: ''
    },

    position: {
      type: String,
      required: [true, 'Staff position is required'],
      trim: true
    },

    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
)

const Staff = mongoose.model('Staff', staffSchema)

module.exports = Staff
