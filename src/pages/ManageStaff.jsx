
import { useEffect, useState } from 'react'
import axios from 'axios'
import {
  Users,
  Plus,
  X,
  Edit,
  Trash2,
  Phone,
  Mail,
  BriefcaseBusiness,
  Store
} from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function ManageStaff() {
  const { token } = useAuth()

  const [businesses, setBusinesses] = useState([])
  const [selectedBusiness, setSelectedBusiness] = useState('')
  const [staffMembers, setStaffMembers] = useState([])

  const [showForm, setShowForm] = useState(false)
  const [editingStaff, setEditingStaff] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    position: ''
  })

  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [deletingId, setDeletingId] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const headers = {
    Authorization: `Bearer ${token}`
  }

  // Load owner's businesses
  const fetchBusinesses = async () => {
    try {
      const response = await axios.get(
        'http://localhost:5000/api/businesses/my-businesses',
        { headers }
      )

      const businessList = Array.isArray(response.data)
        ? response.data
        : response.data.businesses || []

      setBusinesses(businessList)

      if (businessList.length > 0) {
        setSelectedBusiness(businessList[0]._id)
      }
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load businesses.'
      )
    } finally {
      setLoading(false)
    }
  }

  // Load staff members
  const fetchStaff = async (businessId) => {
    if (!businessId) return

    try {
      const response = await axios.get(
        `http://localhost:5000/api/staff/business/${businessId}`,
        { headers }
      )

      setStaffMembers(response.data.staff || [])
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to load staff members.'
      )
    }
  }

  useEffect(() => {
    fetchBusinesses()
  }, [])

  useEffect(() => {
    if (selectedBusiness) {
      fetchStaff(selectedBusiness)
    } else {
      setStaffMembers([])
    }
  }, [selectedBusiness])

  // Handle input changes
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  // Open add form
  const handleAdd = () => {
    setEditingStaff(null)
    setFormData({
      name: '',
      email: '',
      phone: '',
      position: ''
    })
    setMessage('')
    setError('')
    setShowForm(true)
  }

  // Open edit form
  const handleEdit = (staff) => {
    setEditingStaff(staff)
    setFormData({
      name: staff.name,
      email: staff.email,
      phone: staff.phone || '',
      position: staff.position
    })
    setMessage('')
    setError('')
    setShowForm(true)
  }

  // Add or update staff
  const handleSubmit = async (e) => {
    e.preventDefault()

    setSaving(true)
    setMessage('')
    setError('')

    try {
      if (editingStaff) {
        await axios.put(
          `http://localhost:5000/api/staff/${editingStaff._id}`,
          formData,
          { headers }
        )

        setMessage('Staff member updated successfully!')
      } else {
        await axios.post(
          'http://localhost:5000/api/staff',
          {
            ...formData,
            business: selectedBusiness
          },
          { headers }
        )

        setMessage('Staff member added successfully!')
      }

      setShowForm(false)
      setEditingStaff(null)

      setFormData({
        name: '',
        email: '',
        phone: '',
        position: ''
      })

      await fetchStaff(selectedBusiness)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Something went wrong.'
      )
    } finally {
      setSaving(false)
    }
  }

  // Delete staff
  const handleDelete = async (staffId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this staff member?'
    )

    if (!confirmed) return

    setDeletingId(staffId)
    setMessage('')
    setError('')

    try {
      await axios.delete(
        `http://localhost:5000/api/staff/${staffId}`,
        { headers }
      )

      setMessage('Staff member deleted successfully!')
      await fetchStaff(selectedBusiness)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to delete staff member.'
      )
    } finally {
      setDeletingId(null)
    }
  }

  // Toggle active status
  const handleToggleStatus = async (staff) => {
    setError('')
    setMessage('')

    try {
      await axios.put(
        `http://localhost:5000/api/staff/${staff._id}`,
        {
          isActive: !staff.isActive
        },
        { headers }
      )

      setMessage('Staff status updated successfully!')
      await fetchStaff(selectedBusiness)
    } catch (err) {
      setError(
        err.response?.data?.message || 'Failed to update staff status.'
      )
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">Loading staff management...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-indigo-600">
              <Users size={22} />
              <span className="font-semibold">Staff Management</span>
            </div>

            <h1 className="text-3xl font-bold text-gray-900">
              Manage Your Staff
            </h1>

            <p className="mt-2 text-gray-500">
              Add and manage staff members for your businesses.
            </p>
          </div>

          <button
            onClick={handleAdd}
            disabled={!selectedBusiness}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 font-semibold text-white transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Plus size={20} />
            Add Staff
          </button>
        </div>

        {/* Messages */}
        {message && (
          <div className="mb-5 rounded-xl bg-green-100 p-4 text-green-700">
            {message}
          </div>
        )}

        {error && (
          <div className="mb-5 rounded-xl bg-red-100 p-4 text-red-700">
            {error}
          </div>
        )}

        {/* Business Selection */}
        <div className="mb-6 rounded-2xl bg-white p-5 shadow-sm">
          <label className="mb-2 block font-semibold text-gray-700">
            Select Business
          </label>

          <select
            value={selectedBusiness}
            onChange={(e) => {
              setSelectedBusiness(e.target.value)
              setMessage('')
              setError('')
            }}
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
          >
            {businesses.map((business) => (
              <option key={business._id} value={business._id}>
                {business.businessName}
              </option>
            ))}
          </select>
        </div>

        {/* Staff Count */}
        <div className="mb-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-4">
            <div className="rounded-xl bg-indigo-100 p-3 text-indigo-600">
              <Users size={26} />
            </div>

            <div>
              <p className="text-sm text-gray-500">Total Staff Members</p>
              <h2 className="text-2xl font-bold text-gray-900">
                {staffMembers.length}
              </h2>
            </div>
          </div>
        </div>

        {/* Staff List */}
        {businesses.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <Store size={42} className="mx-auto mb-4 text-gray-400" />
            <h2 className="text-xl font-bold text-gray-800">
              No Businesses Found
            </h2>
            <p className="mt-2 text-gray-500">
              Register a business before adding staff members.
            </p>
          </div>
        ) : staffMembers.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <Users size={42} className="mx-auto mb-4 text-gray-400" />

            <h2 className="text-xl font-bold text-gray-800">
              No Staff Members Found
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't added any staff members yet.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {staffMembers.map((staff) => (
              <div
                key={staff._id}
                className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                      <Users size={23} />
                    </div>

                    <div>
                      <h3 className="font-bold text-gray-900">
                        {staff.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {staff.position}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      staff.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-600'
                    }`}
                  >
                    {staff.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>

                <div className="space-y-3 border-t border-gray-100 pt-4 text-sm text-gray-600">
                  <p className="flex items-center gap-2 break-all">
                    <Mail size={16} className="shrink-0" />
                    {staff.email}
                  </p>

                  <p className="flex items-center gap-2">
                    <Phone size={16} />
                    {staff.phone || 'No phone number'}
                  </p>

                  <p className="flex items-center gap-2">
                    <BriefcaseBusiness size={16} />
                    {staff.position}
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                  <button
                    onClick={() => handleEdit(staff)}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-indigo-50 px-3 py-2 text-sm font-semibold text-indigo-600 hover:bg-indigo-100"
                  >
                    <Edit size={16} />
                    Edit
                  </button>

                  <button
                    onClick={() => handleToggleStatus(staff)}
                    className="flex-1 rounded-lg bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-700 hover:bg-amber-100"
                  >
                    {staff.isActive ? 'Deactivate' : 'Activate'}
                  </button>

                  <button
                    onClick={() => handleDelete(staff._id)}
                    disabled={deletingId === staff._id}
                    className="flex items-center justify-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600 hover:bg-red-100 disabled:opacity-50"
                  >
                    <Trash2 size={16} />
                    {deletingId === staff._id ? 'Deleting...' : 'Delete'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Add / Edit Form */}
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">

              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">
                  {editingStaff ? 'Edit Staff Member' : 'Add Staff Member'}
                </h2>

                <button
                  onClick={() => setShowForm(false)}
                  className="rounded-lg p-2 text-gray-500 hover:bg-gray-100"
                >
                  <X size={21} />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter staff name"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter email address"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Enter phone number"
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-gray-700">
                    Position
                  </label>

                  <input
                    type="text"
                    name="position"
                    value={formData.position}
                    onChange={handleChange}
                    placeholder="e.g. Hair Stylist"
                    required
                    className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="flex gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 rounded-xl border border-gray-200 px-4 py-3 font-semibold text-gray-600 hover:bg-gray-50"
                  >
                    Cancel
                  </button>

                  <button
                    type="submit"
                    disabled={saving}
                    className="flex-1 rounded-xl bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {saving
                      ? 'Saving...'
                      : editingStaff
                        ? 'Update Staff'
                        : 'Add Staff'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageStaff
