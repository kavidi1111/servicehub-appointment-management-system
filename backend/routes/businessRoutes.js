
const express = require('express')

const router = express.Router()

const {
  createBusiness,
  getMyBusinesses,
  updateBusiness,
  deleteBusiness
} = require('../controllers/businessController')

const { protect, authorizeRoles } = require('../middleware/authMiddleware')

// Create a business
router.post(
  '/',
  protect,
  authorizeRoles('business_owner'),
  createBusiness
)

// Get logged-in owner's businesses
router.get(
  '/my-businesses',
  protect,
  authorizeRoles('business_owner'),
  getMyBusinesses
)

// Update business details
router.put(
  '/:id',
  protect,
  authorizeRoles('business_owner'),
  updateBusiness
)

// Delete business
router.delete(
  '/:id',
  protect,
  authorizeRoles('business_owner'),
  deleteBusiness
)

module.exports = router
