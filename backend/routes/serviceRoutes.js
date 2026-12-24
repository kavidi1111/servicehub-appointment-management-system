
const express = require('express')
const router = express.Router()

const {
  createService,
  getBusinessServices,
  getPublicBusinessServices,
  updateService,
  deleteService
} = require('../controllers/serviceController')

const {
  protect,
  authorizeRoles
} = require('../middleware/authMiddleware')

// Get public services of an approved business
router.get(
  '/public/business/:businessId',
  getPublicBusinessServices
)

// Create a service
router.post(
  '/',
  protect,
  authorizeRoles('business_owner'),
  createService
)

// Get services of a business (Owner)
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
