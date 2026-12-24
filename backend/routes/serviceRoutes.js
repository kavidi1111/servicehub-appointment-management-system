
const express = require('express')
const router = express.Router()

const {
  createService,
  getBusinessServices,
  updateService,
  deleteService
} = require('../controllers/serviceController')

const {
  protect,
  authorizeRoles
} = require('../middleware/authMiddleware')

// Create a service
router.post(
  '/',
  protect,
  authorizeRoles('business_owner'),
  createService
)

// Get services of a business
router.get(
  '/business/:businessId',
  protect,
  authorizeRoles('business_owner'),
  getBusinessServices
)

// Update a service
router.put(
  '/:id',
  protect,
  authorizeRoles('business_owner'),
  updateService
)

// Delete a service
router.delete(
  '/:id',
  protect,
  authorizeRoles('business_owner'),
  deleteService
)

module.exports = router
