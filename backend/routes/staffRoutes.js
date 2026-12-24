

const express = require('express')
const router = express.Router()

const {
  createStaff,
  getBusinessStaff,
  updateStaff,
  deleteStaff
} = require('../controllers/staffController')

const {
  protect,
  authorizeRoles
} = require('../middleware/authMiddleware')

// Create a staff member
router.post(
  '/',
  protect,
  authorizeRoles('business_owner'),
  createStaff
)

// Get staff members of a business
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
