
const User = require('../models/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  )
}

// Register a new user
const registerUser = async (req, res) => {
  try {
    const { name, email, password, phone, role } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({
        message: 'Please provide name, email and password'
      })
    }

    if (role && role !== 'customer' && role !== 'business_owner') {
      return res.status(400).json({
        message: 'Invalid registration role'
      })
    }

    const existingUser = await User.findOne({
      email: email.toLowerCase().trim()
    })

    if (existingUser) {
      return res.status(409).json({
        message: 'User already exists'
      })
    }

    const hashedPassword = await bcrypt.hash(password, 12)

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      role: role || 'customer'
    })

    res.status(201).json({
      message: 'User registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      },
      token: generateToken(user._id)
    })
  } catch (error) {
    console.error('Registration Error:', error.message)

    res.status(500).json({
      message: 'Server error during registration'
    })
  }
}

// Login user
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    if (!email || !password) {
      return res.status(400).json({
        message: 'Please provide email and password'
      })
    }

    const user = await User.findOne({
      email: email.toLowerCase().trim()
    })

    if (!user) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    if (!user.isActive) {
      return res.status(403).json({
        message: 'Your account is inactive'
      })
    }

    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({
        message: 'Invalid email or password'
      })
    }

    res.status(200).json({
      message: 'Login successful',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        role: user.role
      },
      token: generateToken(user._id)
    })
  } catch (error) {
    console.error('Login Error:', error.message)

    res.status(500).json({
      message: 'Server error during login'
    })
  }
}

// Get logged-in user profile
const getUserProfile = async (req, res) => {
  try {
    res.status(200).json({
      message: 'User profile retrieved successfully',
      user: req.user
    })
  } catch (error) {
    console.error('Profile Error:', error.message)

    res.status(500).json({
      message: 'Server error while retrieving profile'
    })
  }
}

module.exports = {
  registerUser,
  loginUser,
  getUserProfile
}
