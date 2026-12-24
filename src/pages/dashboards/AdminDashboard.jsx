
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import {
  CalendarCheck,
  Users,
  Store,
  ShieldCheck,
  LogOut
} from 'lucide-react'

function AdminDashboard() {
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
            Manage the ServiceHub platform.
          </p>
        </div>

        {/* Dashboard Cards */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-purple-100 p-3 text-purple-600">
              <Users size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Manage Users
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              View and manage registered users.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-blue-100 p-3 text-blue-600">
              <Store size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Manage Businesses
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Review and manage business accounts.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-4 inline-flex rounded-xl bg-green-100 p-3 text-green-600">
              <ShieldCheck size={25} />
            </div>

            <h3 className="text-lg font-bold text-gray-900">
              Platform Management
            </h3>

            <p className="mt-2 text-sm text-gray-500">
              Monitor and manage platform activities.
            </p>
          </div>

        </div>

        {/* Account Information */}
        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">

          <h3 className="mb-4 text-xl font-bold text-gray-900">
            Admin Information
          </h3>

          <p className="text-gray-600">
            <span className="font-semibold">Name:</span> {user?.name}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Email:</span> {user?.email}
          </p>

          <p className="mt-2 text-gray-600">
            <span className="font-semibold">Role:</span> Admin
          </p>

        </div>

      </main>

    </div>
  )
}

export default AdminDashboard
