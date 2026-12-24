
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import {
  CalendarDays,
  Clock,
  Store,
  User,
  ClipboardList,
  CheckCircle,
  AlertCircle
} from 'lucide-react'

function BookAppointment() {
  const { token } = useAuth()

  const [businesses, setBusinesses] = useState([])
  const [services, setServices] = useState([])
  const [staffMembers, setStaffMembers] = useState([])

  const [businessId, setBusinessId] = useState('')
  const [serviceId, setServiceId] = useState('')
  const [staffId, setStaffId] = useState('')
  const [appointmentDate, setAppointmentDate] = useState('')
  const [startTime, setStartTime] = useState('')
  const [notes, setNotes] = useState('')

  const [loading, setLoading] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const API_URL = 'http://localhost:5000/api'

  // Get approved businesses
  useEffect(() => {
    const fetchBusinesses = async () => {
      try {
        setLoading(true)

        const response = await axios.get(
          `${API_URL}/businesses/approved`,
          {
            headers: {
              Authorization: `Bearer ${token}`
            }
          }
        )

        const data = response.data.businesses || response.data
        setBusinesses(data)
      } catch (err) {
        setError('Failed to load businesses.')
      } finally {
        setLoading(false)
      }
    }

    fetchBusinesses()
  }, [token])

  // Get services and staff when business changes
  useEffect(() => {
    if (!businessId) {
      setServices([])
      setStaffMembers([])
      return
    }

    const fetchBusinessDetails = async () => {
      try {
        const [serviceResponse, staffResponse] = await Promise.all([
          axios.get(
            `${API_URL}/services/public/business/${businessId}`
          ),
          axios.get(
            `${API_URL}/staff/public/business/${businessId}`
          )
        ])

        setServices(
          serviceResponse.data.services || serviceResponse.data
        )

        setStaffMembers(
          staffResponse.data.staff || staffResponse.data
        )
      } catch (err) {
        setError('Failed to load services or staff.')
      }
    }

    fetchBusinessDetails()
  }, [businessId])

  // Book appointment
  const handleSubmit = async (e) => {
    e.preventDefault()

    setError('')
    setMessage('')

    try {
      setSubmitting(true)

      const response = await axios.post(
        `${API_URL}/appointments`,
        {
          businessId,
          serviceId,
          staffId: staffId || null,
          appointmentDate,
          startTime,
          notes
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setMessage(response.data.message)

      setServiceId('')
      setStaffId('')
      setAppointmentDate('')
      setStartTime('')
      setNotes('')
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to book appointment.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Book an Appointment
          </h1>

          <p className="mt-2 text-gray-500">
            Choose your preferred business, service and appointment time.
          </p>
        </div>

        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">

          {message && (
            <div className="mb-6 flex items-center gap-2 rounded-lg bg-green-50 p-4 text-green-700">
              <CheckCircle size={20} />
              {message}
            </div>
          )}

          {error && (
            <div className="mb-6 flex items-center gap-2 rounded-lg bg-red-50 p-4 text-red-600">
              <AlertCircle size={20} />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">

            {/* Business */}
            <div>
              <label className="mb-2 flex items-center gap-2 font-medium text-gray-700">
                <Store size={18} />
                Select Business
              </label>

              <select
                value={businessId}
                onChange={(e) => {
                  setBusinessId(e.target.value)
                  setServiceId('')
                  setStaffId('')
                  setError('')
                }}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              >
                <option value="">Choose a business</option>

                {businesses.map((business) => (
                  <option key={business._id} value={business._id}>
                    {business.businessName}
                  </option>
                ))}
              </select>

              {!loading && businesses.length === 0 && (
                <p className="mt-2 text-sm text-gray-500">
                  No approved businesses available.
                </p>
              )}
            </div>

            {/* Service */}
            <div>
              <label className="mb-2 flex items-center gap-2 font-medium text-gray-700">
                <ClipboardList size={18} />
                Select Service
              </label>

              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                required
                disabled={!businessId}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              >
                <option value="">Choose a service</option>

                {services.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service.serviceName} - Rs. {service.price}
                  </option>
                ))}
              </select>
            </div>

            {/* Staff */}
            <div>
              <label className="mb-2 flex items-center gap-2 font-medium text-gray-700">
                <User size={18} />
                Select Staff Member
              </label>

              <select
                value={staffId}
                onChange={(e) => setStaffId(e.target.value)}
                disabled={!businessId}
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              >
                <option value="">Any available staff member</option>

                {staffMembers.map((staff) => (
                  <option key={staff._id} value={staff._id}>
                    {staff.name} - {staff.position}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 flex items-center gap-2 font-medium text-gray-700">
                <CalendarDays size={18} />
                Appointment Date
              </label>

              <input
                type="date"
                value={appointmentDate}
                min={new Date().toLocaleDateString('en-CA')}
                onChange={(e) => setAppointmentDate(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              />
            </div>

            {/* Time */}
            <div>
              <label className="mb-2 flex items-center gap-2 font-medium text-gray-700">
                <Clock size={18} />
                Start Time
              </label>

              <input
                type="time"
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                required
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              />
            </div>

            {/* Notes */}
            <div>
              <label className="mb-2 block font-medium text-gray-700">
                Additional Notes (Optional)
              </label>

              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                rows="3"
                placeholder="Enter any additional information..."
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-purple-500"
              />
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={submitting || loading}
              className="w-full rounded-lg bg-purple-600 py-3 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {submitting ? 'Booking...' : 'Book Appointment'}
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}

export default BookAppointment
