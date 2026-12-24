
const express = require('express')
const router = express.Router()

const {
  createStaff,
  getBusinessStaff,
  getPublicBusinessStaff,
  updateStaff,
  deleteStaff
} = require('../controllers/staffController')

const {
  protect,
  authorizeRoles
} = require('../middleware/authMiddleware')

// Get public staff members of an approved business
router.get(
  '/public/business/:businessId',
  getPublicBusinessStaff
)

// Create a staff member
router.post(
  '/',
  protect,
  authorizeRoles('business_owner'),
  createStaff
)

// Get staff members of a business (Owner)
router.get(
  '/business/:businessId',
  protect,
  authorizeRoles('business_owner'),
  getBusinessStaff
)

// Update staff details
router.put(
  '/:id',
  protect,
  authorizeRoles('business_owner'),
  updateStaff
)

// Delete a staff member
router.delete(
  '/:id',
  protect,
  authorizeRoles('business_owner'),
  deleteStaff
)

module.exports = router
