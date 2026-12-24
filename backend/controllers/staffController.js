
const Staff = require('../models/Staff')
const Business = require('../models/Business')

// Create a new staff member
const createStaff = async (req, res) => {
  try {
    const {
      business,
      name,
      email,
      phone,
      position
    } = req.body

    const existingBusiness = await Business.findOne({
      _id: business,
      owner: req.user._id
    })

    if (!existingBusiness) {
      return res.status(404).json({
        message: 'Business not found or access denied.'
      })
    }

    const staff = await Staff.create({
      business,
      name,
      email,
      phone,
      position
    })

    res.status(201).json({
      message: 'Staff member added successfully!',
      staff
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to add staff member.',
      error: error.message
    })
  }
}

// Get staff members belonging to a business (Owner)
const getBusinessStaff = async (req, res) => {
  try {
    const existingBusiness = await Business.findOne({
      _id: req.params.businessId,
      owner: req.user._id
    })

    if (!existingBusiness) {
      return res.status(404).json({
        message: 'Business not found or access denied.'
      })
    }

    const staff = await Staff.find({
      business: req.params.businessId
    })

    res.status(200).json({
      count: staff.length,
      staff
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load staff members.',
      error: error.message
    })
  }
}

// Get active staff members for an approved business (Public)
const getPublicBusinessStaff = async (req, res) => {
  try {
    const business = await Business.findOne({
      _id: req.params.businessId,
      isApproved: true,
      isActive: true
    })

    if (!business) {
      return res.status(404).json({
        message: 'Approved business not found.'
      })
    }

    const staff = await Staff.find({
      business: req.params.businessId,
      isActive: true
    }).select('-email')

    res.status(200).json({
      count: staff.length,
      staff
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load public staff members.',
      error: error.message
    })
  }
}

// Update staff details
const updateStaff = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id)

    if (!staff) {
      return res.status(404).json({
        message: 'Staff member not found.'
      })
    }

    const existingBusiness = await Business.findOne({
      _id: staff.business,
      owner: req.user._id
    })

    if (!existingBusiness) {
      return res.status(403).json({
        message: 'Access denied.'
      })
    }

    const {
      name,
      email,
      phone,
      position,
      isActive
    } = req.body

    if (name !== undefined) staff.name = name
    if (email !== undefined) staff.email = email
    if (phone !== undefined) staff.phone = phone
    if (position !== undefined) staff.position = position
    if (isActive !== undefined) staff.isActive = isActive

    await staff.save()

    res.status(200).json({
      message: 'Staff member updated successfully!',
      staff
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update staff member.',
      error: error.message
    })
  }
}

// Delete a staff member
const deleteStaff = async (req, res) => {
  try {
    const staff = await Staff.findById(req.params.id)

    if (!staff) {
      return res.status(404).json({
        message: 'Staff member not found.'
      })
    }

    const existingBusiness = await Business.findOne({
      _id: staff.business,
      owner: req.user._id
    })

    if (!existingBusiness) {
      return res.status(403).json({
        message: 'Access denied.'
      })
    }

    await staff.deleteOne()

    res.status(200).json({
      message: 'Staff member deleted successfully!'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete staff member.',
      error: error.message
    })
  }
}

module.exports = {
  createStaff,
  getBusinessStaff,
  getPublicBusinessStaff,
  updateStaff,
  deleteStaff
}
