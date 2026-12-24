
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  CalendarCheck,
  Store,
  Users,
  BriefcaseBusiness,
  LogOut,
  ClipboardList
} from 'lucide-react'

function BusinessOwnerDashboard() {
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
            Welcome, {user?.name}!
          </h2>

          <p className="mt-2 text-gray-500">
            Manage your business with ServiceHub.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          {/* My Business */}
          <div
            onClick={() => navigate('/my-businesses')}
            className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 inline-flex rounded-xl bg-purple-100 p-3 text-purple-600">
              <Store size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              My Business
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Create and manage your business profile.
            </p>
          </div>

          {/* Manage Services */}
          <div
            onClick={() => navigate('/my-services')}
            className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
              <BriefcaseBusiness size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Manage Services
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Add and update the services you offer.
            </p>
          </div>

          {/* Manage Staff */}
          <div
            onClick={() => navigate('/my-staff')}
            className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 inline-flex rounded-xl bg-green-100 p-3 text-green-600">
              <Users size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Manage Staff
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Add and manage your business staff.
            </p>
          </div>

          {/* Manage Appointments */}
          <div
            onClick={() => navigate('/manage-appointments')}
            className="cursor-pointer rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
          >
            <div className="mb-4 inline-flex rounded-xl bg-orange-100 p-3 text-orange-600">
              <ClipboardList size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Manage Appointments
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              View and manage customer appointments.
            </p>
          </div>

        </div>

        {/* Account Information */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Business Owner Information
          </h3>

          <p className="text-gray-600">
            <span className="font-semibold">Name:</span> {user?.name}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Email:</span> {user?.email}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Role:</span> Business Owner
          </p>

        </div>

      </main>

    </div>
  )
}

export default BusinessOwnerDashboard
