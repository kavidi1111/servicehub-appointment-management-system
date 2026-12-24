
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  CalendarCheck,
  Search,
  Clock,
  User,
  LogOut
} from 'lucide-react'

function CustomerDashboard() {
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
            Welcome to your Customer Dashboard.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {/* Find Services */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-purple-100 p-3 text-purple-600">
              <Search size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Find Services
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Discover businesses and services near you.
            </p>

            <button
              onClick={() => navigate('/book-appointment')}
              className="mt-5 w-full rounded-lg bg-purple-600 py-2.5 font-semibold text-white transition hover:bg-purple-700"
            >
              Book Appointment
            </button>
          </div>

          {/* My Appointments */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
              <CalendarCheck size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              My Appointments
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              View and manage your appointments.
            </p>

            <button
              onClick={() => navigate('/my-appointments')}
              className="mt-5 w-full rounded-lg bg-blue-600 py-2.5 font-semibold text-white transition hover:bg-blue-700"
            >
              View My Appointments
            </button>
          </div>

          {/* Appointment History */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-green-100 p-3 text-green-600">
              <Clock size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Appointment History
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Check your previous appointments.
            </p>
          </div>

        </div>

        {/* Account Information */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

          <div className="mb-4 flex items-center gap-3">
            <User className="text-purple-600" size={24} />

            <h3 className="text-xl font-bold text-gray-900">
              Account Information
            </h3>
          </div>

          <p className="text-gray-600">
            <span className="font-semibold">Name:</span> {user?.name}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Email:</span> {user?.email}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Role:</span> Customer
          </p>

        </div>

      </main>

    </div>
  )
}

export default CustomerDashboard
