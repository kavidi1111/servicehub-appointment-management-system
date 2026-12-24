
const Business = require('../models/Business')

// Create a new business
const createBusiness = async (req, res) => {
  try {
    const {
      businessName,
      description,
      category,
      address,
      phone,
      email
    } = req.body

    const business = await Business.create({
      owner: req.user._id,
      businessName,
      description,
      category,
      address,
      phone,
      email
    })

    res.status(201).json({
      message: 'Business created successfully',
      business
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create business',
      error: error.message
    })
  }
}

// Get logged-in owner's businesses
const getMyBusinesses = async (req, res) => {
  try {
    const businesses = await Business.find({
      owner: req.user._id
    })

    res.status(200).json({
      message: 'Businesses retrieved successfully',
      businesses
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve businesses',
      error: error.message
    })
  }
}

// Get all approved businesses (Public)
const getApprovedBusinesses = async (req, res) => {
  try {
    const businesses = await Business.find({
      isApproved: true,
      isActive: true
    })

    res.status(200).json({
      count: businesses.length,
      businesses
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to retrieve approved businesses',
      error: error.message
    })
  }
}

// Update business details
const updateBusiness = async (req, res) => {
  try {
    const business = await Business.findOne({
      _id: req.params.id,
      owner: req.user._id
    })

    if (!business) {
      return res.status(404).json({
        message: 'Business not found'
      })
    }

    const {
      businessName,
      description,
      category,
      address,
      phone,
      email
    } = req.body

    business.businessName = businessName ?? business.businessName
    business.description = description ?? business.description
    business.category = category ?? business.category
    business.address = address ?? business.address
    business.phone = phone ?? business.phone
    business.email = email ?? business.email

    const updatedBusiness = await business.save()

    res.status(200).json({
      message: 'Business updated successfully',
      business: updatedBusiness
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update business',
      error: error.message
    })
  }
}

// Delete business
const deleteBusiness = async (req, res) => {
  try {
    const business = await Business.findOne({
      _id: req.params.id,
      owner: req.user._id
    })

    if (!business) {
      return res.status(404).json({
        message: 'Business not found'
      })
    }

    await business.deleteOne()

    res.status(200).json({
      message: 'Business deleted successfully'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete business',
      error: error.message
    })
  }
}

module.exports = {
  createBusiness,
  getMyBusinesses,
  getApprovedBusinesses,
  updateBusiness,
  deleteBusiness
}
