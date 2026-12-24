const express = require('express')
const router = express.Router()

const {
  createAppointment,
  getMyAppointments,
  cancelMyAppointment,
  getBusinessAppointments,
  updateAppointmentStatus
} = require('../controllers/appointmentController')

const {
  protect,
  authorizeRoles
} = require('../middleware/authMiddleware')

// Customer: Book an appointment
router.post(
  '/',
  protect,
  authorizeRoles('customer'),
  createAppointment
)

// Customer: View own appointments
router.get(
  '/my-appointments',
  protect,
  authorizeRoles('customer'),
  getMyAppointments
)

// Customer: Cancel own pending appointment
router.put(
  '/:id/cancel',
  protect,
  authorizeRoles('customer'),
  cancelMyAppointment
)

// Business owner: View business appointments
router.get(
  '/business/:businessId',
  protect,
  authorizeRoles('business_owner'),
  getBusinessAppointments
)

// Business owner: Update appointment status
router.put(
  '/:id/status',
  protect,
  authorizeRoles('business_owner'),
  updateAppointmentStatus
)

module.exports = router