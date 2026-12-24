
import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Plus,
  Scissors,
  Trash2,
  Edit,
  X,
  Clock,
  DollarSign
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function ManageServices() {
  const { token } = useAuth()

  const [businesses, setBusinesses] = useState([])
  const [selectedBusiness, setSelectedBusiness] = useState('')
  const [services, setServices] = useState([])

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    serviceName: '',
    description: '',
    price: '',
    duration: ''
  })

  const fetchBusinesses = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/businesses/my-businesses',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setBusinesses(response.data.businesses || response.data)

      const businessList = response.data.businesses || response.data

      if (businessList.length > 0) {
        setSelectedBusiness(businessList[0]._id)
      }
    } catch (err) {
      setError('Failed to load businesses.')
    } finally {
      setLoading(false)
    }
  }

  const fetchServices = async (businessId) => {
    if (!businessId) return

    try {
      const response = await axios.get(
        `http://localhost:5000/api/services/business/${businessId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setServices(response.data.services)
    } catch (err) {
      setError('Failed to load services.')
    }
  }

  useEffect(() => {
    fetchBusinesses()
  }, [])

  useEffect(() => {
    if (selectedBusiness) {
      fetchServices(selectedBusiness)
    } else {
      setServices([])
    }
  }, [selectedBusiness])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const resetForm = () => {
    setFormData({
      serviceName: '',
      description: '',
      price: '',
      duration: ''
    })
    setEditingId(null)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    setError('')

    try {
      const serviceData = {
        ...formData,
        business: selectedBusiness,
        price: Number(formData.price),
        duration: Number(formData.duration)
      }

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/services/${editingId}`,
          serviceData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        setMessage('Service updated successfully!')
      } else {
        await axios.post(
          'http://localhost:5000/api/services',
          serviceData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )
        setMessage('Service created successfully!')
      }

      resetForm()
      fetchServices(selectedBusiness)
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong.')
    } finally {
      setSaving(false)
    }
  }

  const handleEdit = (service) => {
    setEditingId(service._id)
    setFormData({
      serviceName: service.serviceName,
      description: service.description,
      price: service.price,
      duration: service.duration
    })

    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const handleDelete = async (serviceId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this service?'
    )

    if (!confirmed) return

    try {
      await axios.delete(
        `http://localhost:5000/api/services/${serviceId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage('Service deleted successfully!')
      fetchServices(selectedBusiness)
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete service.')
    }
  }

  if (loading) {
    return <div className="p-8 text-center">Loading...</div>
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Manage Services
          </h1>
          <p className="mt-2 text-gray-500">
            Add, update and manage your business services.
          </p>
        </div>

        {message && (
          <div className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">
            {error}
          </div>
        )}

        {businesses.length === 0 ? (
          <div className="rounded-xl bg-white p-8 text-center shadow-sm">
            <p className="text-gray-600">
              No businesses found. Please create a business first.
            </p>
          </div>
        ) : (
          <>
            <div className="mb-6 rounded-xl bg-white p-5 shadow-sm">
              <label className="mb-2 block font-medium text-gray-700">
                Select Business
              </label>

              <select
                value={selectedBusiness}
                onChange={(e) => setSelectedBusiness(e.target.value)}
                className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-500"
              >
                {businesses.map((business) => (
                  <option key={business._id} value={business._id}>
                    {business.businessName}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
              <h2 className="mb-5 text-xl font-semibold text-gray-800">
                {editingId ? 'Edit Service' : 'Add New Service'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Service Name
                  </label>
                  <input
                    type="text"
                    name="serviceName"
                    value={formData.serviceName}
                    onChange={handleChange}
                    placeholder="e.g. Hair Cut"
                    required
                    className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-500"
                  />
                </div>

                <div>
                  <label className="mb-1 block text-sm font-medium">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your service"
                    rows="3"
                    className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-500"
                  />
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-sm font-medium">
                      Price (Rs.)
                    </label>
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleChange}
                      min="0"
                      required
                      placeholder="1500"
                      className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-500"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-medium">
                      Duration (Minutes)
                    </label>
                    <input
                      type="number"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      min="1"
                      required
                      placeholder="30"
                      className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-purple-500"
                    />
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="submit"
                    disabled={saving}
                    className="flex items-center gap-2 rounded-lg bg-purple-600 px-5 py-3 font-medium text-white hover:bg-purple-700 disabled:opacity-60"
                  >
                    <Plus size={18} />
                    {saving
                      ? 'Saving...'
                      : editingId
                        ? 'Update Service'
                        : 'Add Service'}
                  </button>

                  {editingId && (
                    <button
                      type="button"
                      onClick={resetForm}
                      className="flex items-center gap-2 rounded-lg border px-5 py-3"
                    >
                      <X size={18} />
                      Cancel
                    </button>
                  )}
                </div>

              </form>
            </div>

            <div>
              <h2 className="mb-4 text-xl font-semibold text-gray-800">
                Your Services
              </h2>

              {services.length === 0 ? (
                <div className="rounded-xl bg-white p-8 text-center text-gray-500 shadow-sm">
                  No services found for this business.
                </div>
              ) : (
                <div className="grid gap-5 md:grid-cols-2">
                  {services.map((service) => (
                    <div
                      key={service._id}
                      className="rounded-xl bg-white p-5 shadow-sm"
                    >
                      <div className="mb-3 flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="rounded-lg bg-purple-100 p-3 text-purple-600">
                            <Scissors size={22} />
                          </div>

                          <div>
                            <h3 className="font-semibold text-gray-800">
                              {service.serviceName}
                            </h3>
                            <p className="text-sm text-gray-500">
                              {service.description}
                            </p>
                          </div>
                        </div>

                        <span className="rounded-full bg-green-100 px-3 py-1 text-xs text-green-700">
                          {service.isActive ? 'Active' : 'Inactive'}
                        </span>
                      </div>

                      <div className="mb-4 flex gap-5 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <DollarSign size={16} />
                          Rs. {service.price}
                        </span>

                        <span className="flex items-center gap-1">
                          <Clock size={16} />
                          {service.duration} min
                        </span>
                      </div>

                      <div className="flex gap-3 border-t pt-4">
                        <button
                          onClick={() => handleEdit(service)}
                          className="flex items-center gap-2 rounded-lg bg-blue-50 px-4 py-2 text-sm text-blue-600 hover:bg-blue-100"
                        >
                          <Edit size={16} />
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(service._id)}
                          className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-2 text-sm text-red-600 hover:bg-red-100"
                        >
                          <Trash2 size={16} />
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </>
        )}

      </div>
    </div>
  )
}

export default ManageServices
