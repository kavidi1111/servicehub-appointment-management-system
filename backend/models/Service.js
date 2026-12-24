
const mongoose = require('mongoose')

const serviceSchema = new mongoose.Schema(
  {
    business: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Business',
      required: true
    },

    serviceName: {
      type: String,
      required: [true, 'Service name is required'],
      trim: true
    },

    description: {
      type: String,
      trim: true,
      default: ''
    },

    price: {
      type: Number,
      required: [true, 'Service price is required'],
      min: [0, 'Price cannot be negative']
    },

    duration: {
      type: Number,
      required: [true, 'Service duration is required'],
      min: [1, 'Duration must be at least 1 minute']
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

const Service = mongoose.model('Service', serviceSchema)

module.exports = Service
