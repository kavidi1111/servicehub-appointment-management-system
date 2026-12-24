
import { useState, useEffect } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import {
  Store,
  Plus,
  X,
  Edit,
  Trash2,
  MapPin,
  Phone,
  Mail
} from 'lucide-react'

function MyBusiness() {
  const { token } = useAuth()

  const [businesses, setBusinesses] = useState([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [editingId, setEditingId] = useState(null)

  const [formData, setFormData] = useState({
    businessName: '',
    description: '',
    category: '',
    address: '',
    phone: '',
    email: ''
  })

  // Fetch owner's businesses
  const fetchBusinesses = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        'http://localhost:5000/api/businesses/my-businesses',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setBusinesses(response.data.businesses)
    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Failed to load businesses.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchBusinesses()
  }, [token])

  // Handle form inputs
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Reset form
  const resetForm = () => {
    setFormData({
      businessName: '',
      description: '',
      category: '',
      address: '',
      phone: '',
      email: ''
    })

    setEditingId(null)
    setShowForm(false)
  }

  // Open form for new business
  const handleAddBusiness = () => {
    resetForm()
    setError('')
    setSuccess('')
    setShowForm(true)
  }

  // Open form for editing
  const handleEditBusiness = (business) => {
    setEditingId(business._id)

    setFormData({
      businessName: business.businessName || '',
      description: business.description || '',
      category: business.category || '',
      address: business.address || '',
      phone: business.phone || '',
      email: business.email || ''
    })

    setError('')
    setSuccess('')
    setShowForm(true)
  }

  // Save or update business
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      setSaving(true)
      setError('')
      setSuccess('')

      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/businesses/${editingId}`,
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setSuccess('Business updated successfully!')
      } else {
        await axios.post(
          'http://localhost:5000/api/businesses',
          formData,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        setSuccess('Business created successfully!')
      }

      resetForm()
      await fetchBusinesses()

    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Failed to save business.'
      )
    } finally {
      setSaving(false)
    }
  }

  // Delete business
  const handleDeleteBusiness = async (business) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${business.businessName}"?`
    )

    if (!confirmed) return

    try {
      setDeletingId(business._id)
      setError('')
      setSuccess('')

      await axios.delete(
        `http://localhost:5000/api/businesses/${business._id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setSuccess('Business deleted successfully!')

      await fetchBusinesses()

    } catch (error) {
      setError(
        error.response?.data?.message ||
        'Failed to delete business.'
      )
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="min-h-screen bg-purple-50 p-6">
      <div className="mx-auto max-w-6xl">

        {/* Header */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              My Businesses
            </h1>

            <p className="mt-2 text-gray-500">
              Manage your registered businesses.
            </p>
          </div>

          <button
            onClick={handleAddBusiness}
            className="flex items-center gap-2 rounded-xl bg-purple-600 px-5 py-3 font-semibold text-white hover:bg-purple-700"
          >
            <Plus size={20} />
            Add Business
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-6 rounded-xl bg-green-100 p-4 text-green-700">
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-6 rounded-xl bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Business Form */}
        {showForm && (
          <div className="mb-8 rounded-2xl bg-white p-8 shadow-sm">

            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-gray-900">
                {editingId ? 'Edit Business' : 'Add New Business'}
              </h2>

              <button
                type="button"
                onClick={() => {
                  resetForm()
                  setError('')
                }}
                className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
              >
                <X size={22} />
              </button>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid gap-5 sm:grid-cols-2"
            >

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Business Name
                </label>

                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  placeholder="Enter business name"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Beauty Salon">Beauty Salon</option>
                  <option value="Hair Salon">Hair Salon</option>
                  <option value="Beauty Clinic">Beauty Clinic</option>
                  <option value="Repair Centre">Repair Centre</option>
                  <option value="Consulting">Consulting</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Describe your business"
                  rows="3"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Address
                </label>

                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter business address"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block font-medium text-gray-700">
                  Phone Number
                </label>

                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                  required
                />
              </div>

              <div className="sm:col-span-2">
                <label className="mb-2 block font-medium text-gray-700">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter business email"
                  className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
                />
              </div>

              <div className="flex gap-3 sm:col-span-2">

                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-xl bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700 disabled:opacity-60"
                >
                  {saving
                    ? 'Saving...'
                    : editingId
                      ? 'Update Business'
                      : 'Save Business'}
                </button>

              </div>

            </form>
          </div>
        )}

        {/* Business List */}
        {loading ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <p className="text-gray-500">
              Loading businesses...
            </p>
          </div>
        ) : businesses.length === 0 ? (
          <div className="rounded-2xl bg-white p-8 text-center shadow-sm">
            <Store size={45} className="mx-auto text-purple-500" />

            <h2 className="mt-4 text-xl font-bold text-gray-800">
              No Businesses Found
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't registered any businesses yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {businesses.map((business) => (
              <div
                key={business._id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="mb-4 inline-flex rounded-xl bg-purple-100 p-3 text-purple-600">
                  <Store size={25} />
                </div>

                <h2 className="text-xl font-bold text-gray-900">
                  {business.businessName}
                </h2>

                <p className="mt-2 text-sm text-gray-500">
                  {business.description}
                </p>

                <p className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                  <MapPin size={16} />
                  {business.address}
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <Phone size={16} />
                  {business.phone}
                </p>

                <p className="mt-2 flex items-center gap-2 text-sm text-gray-600">
                  <Mail size={16} />
                  {business.email || 'No email provided'}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2">

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      business.isApproved
                        ? 'bg-green-100 text-green-700'
                        : 'bg-yellow-100 text-yellow-700'
                    }`}
                  >
                    {business.isApproved
                      ? 'Approved'
                      : 'Pending Approval'}
                  </span>

                  <div className="flex gap-2">

                    <button
                      onClick={() => handleEditBusiness(business)}
                      disabled={deletingId === business._id}
                      className="flex items-center gap-2 rounded-lg bg-purple-50 px-3 py-2 text-sm font-semibold text-purple-600 hover:bg-purple-100"
                    >
                      <Edit size={16} />
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteBusiness(business)}
                      disabled={deletingId === business._id}
                      className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                    >
                      <Trash2 size={16} />
                      {deletingId === business._id
                        ? 'Deleting...'
                        : 'Delete'}
                    </button>

                  </div>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  )
}

export default MyBusiness
