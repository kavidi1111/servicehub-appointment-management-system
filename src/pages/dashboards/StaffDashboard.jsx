
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  CalendarCheck,
  ClipboardList,
  Clock,
  CalendarDays,
  LogOut
} from 'lucide-react'

function StaffDashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className="min-h-screen bg-purple-50">

      {/* Header */}
      <header className="flex items-center justify-between bg-white px-6 py-4 shadow-sm">

        <div className="flex items-center gap-2">
          <div className="rounded-xl bg-purple-600 p-2 text-white">
            <CalendarCheck size={24} />
          </div>

          <h1 className="text-xl font-bold">
            Service<span className="text-purple-600">Hub</span>
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 font-semibold text-red-600 hover:bg-red-100"
        >
          <LogOut size={18} />
          Logout
        </button>

      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-6xl px-6 py-10">

        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900">
            Hello, {user?.name}!
          </h2>

          <p className="mt-2 text-gray-500">
            Welcome to your Staff Dashboard.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-purple-100 p-3 text-purple-600">
              <ClipboardList size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              My Appointments
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              View your assigned customer appointments.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
              <Clock size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              My Schedule
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Check your working hours and availability.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-green-100 p-3 text-green-600">
              <CalendarDays size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Appointment Updates
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              View appointment status updates.
            </p>
          </div>

        </div>

        {/* Account Information */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Staff Information
          </h3>

          <p className="text-gray-600">
            <span className="font-semibold">Name:</span> {user?.name}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Email:</span> {user?.email}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Role:</span> Staff
          </p>

        </div>

      </main>

    </div>
  )
}

export default StaffDashboard
