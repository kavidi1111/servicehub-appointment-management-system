
const express = require('express')

const router = express.Router()

const {
  registerUser,
  loginUser,
  getUserProfile
} = require('../controllers/userController')

const { protect } = require('../middleware/authMiddleware')

const validateRequest = require('../middleware/validationMiddleware')

const {
  registerValidation,
  loginValidation
} = require('../middleware/userValidation')

// Public routes
router.post('/register', registerValidation, validateRequest, registerUser)
router.post('/login', loginValidation, validateRequest, loginUser)

// Protected route
router.get('/profile', protect, getUserProfile)

module.exports = router
