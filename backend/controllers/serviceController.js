
const Service = require('../models/Service')
const Business = require('../models/Business')

// Create a new service
const createService = async (req, res) => {
  try {
    const { business, serviceName, description, price, duration } = req.body

    const existingBusiness = await Business.findOne({
      _id: business,
      owner: req.user._id
    })

    if (!existingBusiness) {
      return res.status(404).json({
        message: 'Business not found or access denied.'
      })
    }

    const service = await Service.create({
      business,
      serviceName,
      description,
      price,
      duration
    })

    res.status(201).json({
      message: 'Service created successfully!',
      service
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create service.',
      error: error.message
    })
  }
}

// Get services belonging to a business (Owner)
const getBusinessServices = async (req, res) => {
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

    const services = await Service.find({
      business: req.params.businessId
    })

    res.status(200).json({
      count: services.length,
      services
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load services.',
      error: error.message
    })
  }
}

// Get active services for an approved business (Public)
const getPublicBusinessServices = async (req, res) => {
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

    const services = await Service.find({
      business: req.params.businessId,
      isActive: true
    })

    res.status(200).json({
      count: services.length,
      services
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to load public services.',
      error: error.message
    })
  }
}

// Update a service
const updateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)

    if (!service) {
      return res.status(404).json({
        message: 'Service not found.'
      })
    }

    const existingBusiness = await Business.findOne({
      _id: service.business,
      owner: req.user._id
    })

    if (!existingBusiness) {
      return res.status(403).json({
        message: 'Access denied.'
      })
    }

    const { serviceName, description, price, duration, isActive } = req.body

    if (serviceName !== undefined) service.serviceName = serviceName
    if (description !== undefined) service.description = description
    if (price !== undefined) service.price = price
    if (duration !== undefined) service.duration = duration
    if (isActive !== undefined) service.isActive = isActive

    await service.save()

    res.status(200).json({
      message: 'Service updated successfully!',
      service
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update service.',
      error: error.message
    })
  }
}

// Delete a service
const deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)

    if (!service) {
      return res.status(404).json({
        message: 'Service not found.'
      })
    }

    const existingBusiness = await Business.findOne({
      _id: service.business,
      owner: req.user._id
    })

    if (!existingBusiness) {
      return res.status(403).json({
        message: 'Access denied.'
      })
    }

    await service.deleteOne()

    res.status(200).json({
      message: 'Service deleted successfully!'
    })
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete service.',
      error: error.message
    })
  }
}

module.exports = {
  createService,
  getBusinessServices,
  getPublicBusinessServices,
  updateService,
  deleteService
}
