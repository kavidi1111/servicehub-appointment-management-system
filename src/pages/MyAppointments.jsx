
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
  AlertCircle,
  XCircle
} from 'lucide-react'

function MyAppointments() {
  const { token } = useAuth()
  const navigate = useNavigate()

  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancellingId, setCancellingId] = useState(null)
  const [cancelError, setCancelError] = useState('')

  const fetchAppointments = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await axios.get(
        'http://localhost:5000/api/appointments/my-appointments',
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      setAppointments(response.data.appointments || [])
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

  const handleCancelAppointment = async (appointmentId) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this appointment?'
    )

    if (!confirmed) return

    try {
      setCancellingId(appointmentId)
      setCancelError('')

      await axios.put(
        `http://localhost:5000/api/appointments/${appointmentId}/cancel`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      await fetchAppointments()
    } catch (err) {
      setCancelError(
        err.response?.data?.message ||
        'Failed to cancel appointment.'
      )
    } finally {
      setCancellingId(null)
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
          onClick={() => navigate('/customer-dashboard')}
          className="mb-6 flex items-center gap-2 font-semibold text-purple-600 hover:text-purple-800"
        >
          <ArrowLeft size={20} />
          Back to Dashboard
        </button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">
            My Appointments
          </h1>

          <p className="mt-2 text-gray-500">
            View your booked appointments and their current status.
          </p>
        </div>

        {loading && (
          <p className="rounded-xl bg-white p-6 text-center text-gray-500">
            Loading appointments...
          </p>
        )}

        {error && (
          <div className="flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-600">
            <AlertCircle size={20} />
            {error}
          </div>
        )}

        {cancelError && (
          <div className="mb-5 flex items-center gap-2 rounded-xl bg-red-50 p-4 text-red-600">
            <AlertCircle size={20} />
            {cancelError}
          </div>
        )}

        {!loading && !error && appointments.length === 0 && (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <CalendarCheck
              size={45}
              className="mx-auto mb-4 text-purple-400"
            />

            <h2 className="text-xl font-bold text-gray-800">
              No Appointments Yet
            </h2>

            <p className="mt-2 text-gray-500">
              You haven't booked any appointments yet.
            </p>

            <button
              onClick={() => navigate('/book-appointment')}
              className="mt-5 rounded-lg bg-purple-600 px-6 py-3 font-semibold text-white hover:bg-purple-700"
            >
              Book Appointment
            </button>
          </div>
        )}

        {!loading && !error && appointments.length > 0 && (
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
                      Additional Notes
                    </p>
                    <p className="mt-1 text-gray-600">
                      {appointment.notes}
                    </p>
                  </div>
                )}

                {appointment.status === 'pending' && (
                  <div className="mt-5 border-t border-gray-100 pt-4">
                    <button
                      onClick={() => handleCancelAppointment(appointment._id)}
                      disabled={cancellingId === appointment._id}
                      className="flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <XCircle size={18} />
                      {cancellingId === appointment._id
                        ? 'Cancelling...'
                        : 'Cancel Appointment'}
                    </button>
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

export default MyAppointments
