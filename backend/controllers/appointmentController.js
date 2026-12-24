
const Appointment = require('../models/Appointment')
const Business = require('../models/Business')
const Service = require('../models/Service')
const Staff = require('../models/Staff')

// Create a new appointment
const createAppointment = async (req, res) => {
  try {
    const {
      businessId,
      serviceId,
      staffId,
      appointmentDate,
      startTime,
      notes
    } = req.body

    if (!businessId || !serviceId || !appointmentDate || !startTime) {
      return res.status(400).json({
        message: 'Please provide all required appointment details'
      })
    }

    const business = await Business.findOne({
      _id: businessId,
      isActive: true,
      isApproved: true
    })

    if (!business) {
      return res.status(404).json({
        message: 'Business not found or not approved'
      })
    }

    const service = await Service.findOne({
      _id: serviceId,
      business: businessId,
      isActive: true
    })

    if (!service) {
      return res.status(404).json({
        message: 'Service not found or unavailable'
      })
    }

    let staff = null

    if (staffId) {
      staff = await Staff.findOne({
        _id: staffId,
        business: businessId,
        isActive: true
      })

      if (!staff) {
        return res.status(404).json({
          message: 'Staff member not found or unavailable'
        })
      }
    }

    const date = new Date(appointmentDate)
    const timePattern = /^([01]\d|2[0-3]):([0-5]\d)$/

    if (isNaN(date.getTime()) || !timePattern.test(startTime)) {
      return res.status(400).json({
        message: 'Invalid appointment date or start time'
      })
    }

    const [hours, minutes] = startTime.split(':').map(Number)
    const startMinutes = hours * 60 + minutes
    const endMinutes = startMinutes + service.duration

    if (endMinutes >= 24 * 60) {
      return res.status(400).json({
        message: 'Appointment must finish within the same day'
      })
    }

    const endHours = Math.floor(endMinutes / 60)
    const endMins = endMinutes % 60

    const endTime = `${String(endHours).padStart(2, '0')}:${String(endMins).padStart(2, '0')}`

    const overlappingAppointment = await Appointment.findOne({
      business: businessId,
      appointmentDate: date,
      status: { $in: ['pending', 'confirmed'] },
      startTime: { $lt: endTime },
      endTime: { $gt: startTime },
      ...(staffId ? { staff: staffId } : {})
    })

    if (overlappingAppointment) {
      return res.status(409).json({
        message: 'This time slot is already booked'
      })
    }

    const appointment = await Appointment.create({
      customer: req.user._id,
      business: businessId,
      service: serviceId,
      staff: staffId || null,
      appointmentDate: date,
      startTime,
      endTime,
      notes
    })

    res.status(201).json({
      message: 'Appointment booked successfully!',
      appointment
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to book appointment',
      error: error.message
    })
  }
}

// Get logged-in customer's appointments
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({
      customer: req.user._id
    })
      .populate('business', 'businessName address phone')
      .populate('service', 'serviceName price duration')
      .populate('staff', 'name position')
      .sort({ appointmentDate: 1, startTime: 1 })

    res.status(200).json({
      count: appointments.length,
      appointments
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve appointments',
      error: error.message
    })
  }
}

// Cancel customer's own pending appointment
const cancelMyAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      customer: req.user._id
    })

    if (!appointment) {
      return res.status(404).json({
        message: 'Appointment not found'
      })
    }

    if (appointment.status !== 'pending') {
      return res.status(400).json({
        message: 'Only pending appointments can be cancelled'
      })
    }

    appointment.status = 'cancelled'
    await appointment.save()

    res.status(200).json({
      message: 'Appointment cancelled successfully!',
      appointment
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to cancel appointment',
      error: error.message
    })
  }
}

// Get appointments for a business owner's business
const getBusinessAppointments = async (req, res) => {
  try {
    const business = await Business.findOne({
      _id: req.params.businessId,
      owner: req.user._id
    })

    if (!business) {
      return res.status(404).json({
        message: 'Business not found'
      })
    }

    const appointments = await Appointment.find({
      business: business._id
    })
      .populate('customer', 'name email phone')
      .populate('service', 'serviceName price duration')
      .populate('staff', 'name position')
      .sort({ appointmentDate: 1, startTime: 1 })

    res.status(200).json({
      count: appointments.length,
      appointments
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve business appointments',
      error: error.message
    })
  }
}

// Update appointment status (Business Owner)
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status } = req.body

    const allowedStatuses = ['confirmed', 'completed', 'cancelled']

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: 'Invalid appointment status'
      })
    }

    const appointment = await Appointment.findById(req.params.id)

    if (!appointment) {
      return res.status(404).json({
        message: 'Appointment not found'
      })
    }

    const business = await Business.findOne({
      _id: appointment.business,
      owner: req.user._id
    })

    if (!business) {
      return res.status(403).json({
        message: 'You are not authorized to update this appointment'
      })
    }

    appointment.status = status
    await appointment.save()

    res.status(200).json({
      message: 'Appointment status updated successfully!',
      appointment
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update appointment status',
      error: error.message
    })
  }
}

module.exports = {
  createAppointment,
  getMyAppointments,
  cancelMyAppointment,
  getBusinessAppointments,
  updateAppointmentStatus
}
