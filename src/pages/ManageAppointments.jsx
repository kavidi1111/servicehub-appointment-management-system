
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { useAuth } from '../context/AuthContext'
import {
  CalendarCheck,
  ArrowLeft,
  Clock,
  Store,
  User,
  CheckCircle,
  XCircle,
  AlertCircle
} from 'lucide-react'

function ManageAppointments() {
  const { token } = useAuth()
  const navigate = useNavigate()

  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updatingId, setUpdatingId] = useState(null)

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      setError('')

      // Get business owner's businesses
      const businessResponse = await axios.get(
        'http://localhost:5000/api/businesses/my-businesses',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const businesses = businessResponse.data.businesses || []

      // Get appointments for each business
      const appointmentResponses = await Promise.all(
        businesses.map((business) =>
          axios.get(
            `http://localhost:5000/api/appointments/business/${business._id}`,
            {
              headers: {
                Authorization: `Bearer ${token}`
              }
            }
          )
        )
      )

      const allAppointments = appointmentResponses.flatMap(
        (response) => response.data.appointments || []
      )

      setAppointments(allAppointments)
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to load appointments.'
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (token) {
      fetchAppointments()
    }
  }, [token])

  const updateStatus = async (appointmentId, status) => {
    try {
      setUpdatingId(appointmentId)
      setError('')

      await axios.put(
        `http://localhost:5000/api/appointments/${appointmentId}/status`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      await fetchAppointments()
    } catch (err) {
      setError(
        err.response?.data?.message ||
        'Failed to update appointment status.'
      )
    } finally {
      setUpdatingId(null)
    }
  }

  const getStatusStyle = (status) => {
    const styles = {
      pending: 'bg-yellow-100 text-yellow-700',
      confirmed: 'bg-green-100 text-green-700',
      completed: 'bg-blue-100 text-blue-700',
      cancelled: 'bg-red-100 text-red-700'
    }

    return styles[status] || 'bg-gray-100 text-gray-700'
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-GB')
  }

  return (
    <div className="min-h-screen bg-purple-50 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        <button
          onClick={() => navigate('/business-owner-dashboard')}
          className="mb-6 flex items-center gap-2 font-semibold text-purple-600 hover:text-purple-800"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            Manage Appointments
          </h1>

          <p className="mt-2 text-gray-500">
            View customer bookings and manage appointment status.
          </p>
        </div>

        {error && (
          <div className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-600">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {loading && (
          <p className="rounded-xl bg-white p-6 text-center text-gray-500">
            Loading appointments...
          </p>
        )}

        {!loading && appointments.length === 0 && !error && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <CalendarCheck
              size={45}
              className="mx-auto mb-4 text-purple-400"
            />

            <h2 className="text-xl font-bold text-gray-800">
              No Appointments Found
            </h2>

            <p className="mt-2 text-gray-500">
              Customer appointments will appear here.
            </p>
          </div>
        )}

        {!loading && appointments.length > 0 && (
          <div className="space-y-5">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="rounded-2xl bg-white p-6 shadow-sm"
              >
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-gray-900">
                    {appointment.service?.serviceName || 'Service'}
                  </h2>

                  <span
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold capitalize ${getStatusStyle(appointment.status)}`}
                  >
                    {appointment.status}
                  </span>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">

                  <div className="flex items-center gap-3 text-gray-600">
                    <User className="text-purple-600" size={20} />
                    <div>
                      <p className="text-sm text-gray-400">Customer</p>
                      <p className="font-medium">
                        {appointment.customer?.name || 'N/A'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <Store className="text-purple-600" size={20} />
                    <div>
                      <p className="text-sm text-gray-400">Business</p>
                      <p className="font-medium">
                        {appointment.business?.businessName || 'N/A'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <CalendarCheck className="text-purple-600" size={20} />
                    <div>
                      <p className="text-sm text-gray-400">Date</p>
                      <p className="font-medium">
                        {formatDate(appointment.appointmentDate)}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <Clock className="text-purple-600" size={20} />
                    <div>
                      <p className="text-sm text-gray-400">Time</p>
                      <p className="font-medium">
                        {appointment.startTime} - {appointment.endTime}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-gray-600">
                    <User className="text-purple-600" size={20} />
                    <div>
                      <p className="text-sm text-gray-400">Staff Member</p>
                      <p className="font-medium">
                        {appointment.staff?.name || 'Any available staff'}
                      </p>
                    </div>
                  </div>

                </div>

                {appointment.notes && (
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <p className="text-sm text-gray-400">
                      Customer Notes
                    </p>
                    <p className="mt-1 text-gray-600">
                      {appointment.notes}
                    </p>
                  </div>
                )}

                {appointment.status !== 'cancelled' &&
                  appointment.status !== 'completed' && (
                    <div className="mt-5 flex flex-wrap gap-3 border-t border-gray-100 pt-4">

                      {appointment.status === 'pending' && (
                        <button
                          onClick={() => updateStatus(appointment._id, 'confirmed')}
                          disabled={updatingId === appointment._id}
                          className="flex items-center gap-2 rounded-lg bg-green-600 px-5 py-2.5 font-semibold text-white hover:bg-green-700 disabled:opacity-50"
                        >
                          <CheckCircle size={18} />
                          Confirm
                        </button>
                      )}

                      {appointment.status === 'confirmed' && (
                        <button
                          onClick={() => updateStatus(appointment._id, 'completed')}
                          disabled={updatingId === appointment._id}
                          className="flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                        >
                          <CheckCircle size={18} />
                          Complete
                        </button>
                      )}

                      <button
                        onClick={() => {
                          if (window.confirm('Are you sure you want to cancel this appointment?')) {
                            updateStatus(appointment._id, 'cancelled')
                          }
                        }}
                        disabled={updatingId === appointment._id}
                        className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700 disabled:opacity-50"
                      >
                        <XCircle size={18} />
                        Cancel
                      </button>

                      {updatingId === appointment._id && (
                        <p className="self-center text-sm text-gray-500">
                          Updating...
                        </p>
                      )}

                    </div>
                  )}

              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  )
}

export default ManageAppointments
