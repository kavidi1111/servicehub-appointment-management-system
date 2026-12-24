
const mongoose = require('mongoose')

const businessSchema = new mongoose.Schema(
  {
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    businessName: {
      type: String,
      required: [true, 'Business name is required'],
      trim: true
    },

    description: {
      type: String,
      required: [true, 'Business description is required'],
      trim: true
    },

    category: {
      type: String,
      required: [true, 'Business category is required'],
      trim: true
    },

    address: {
      type: String,
      required: [true, 'Business address is required'],
      trim: true
    },

    phone: {
      type: String,
      required: [true, 'Business phone number is required'],
      trim: true
    },

    email: {
      type: String,
      trim: true,
      lowercase: true
    },

    isApproved: {
      type: Boolean,
      default: false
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

const Business = mongoose.model('Business', businessSchema)

module.exports = Business
