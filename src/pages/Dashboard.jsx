
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { CalendarCheck, LogOut, User, Mail, ShieldCheck } from 'lucide-react'

function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  // Logout function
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
          className="flex items-center gap-2 rounded-xl bg-red-50 px-4 py-2 font-semibold text-red-600 transition hover:bg-red-100"
        >
          <LogOut size={18} />
          Logout
        </button>

      </header>

      {/* Dashboard Content */}
      <main className="mx-auto max-w-5xl px-6 py-12">

        <div className="rounded-2xl bg-white p-8 shadow-sm">

          <div className="mb-6 flex items-center gap-3">
            <div className="rounded-full bg-purple-100 p-3 text-purple-600">
              <User size={30} />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                Welcome, {user?.name || 'User'}!
              </h2>

              <p className="text-gray-500">
                Welcome to your ServiceHub Dashboard.
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">

            {/* User Information */}
            <div className="rounded-xl bg-purple-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-purple-600">
                <User size={20} />
                <h3 className="font-semibold">Your Name</h3>
              </div>

              <p className="text-gray-800">
                {user?.name || 'Not available'}
              </p>
            </div>

            {/* Email Information */}
            <div className="rounded-xl bg-purple-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-purple-600">
                <Mail size={20} />
                <h3 className="font-semibold">Email Address</h3>
              </div>

              <p className="break-all text-gray-800">
                {user?.email || 'Not available'}
              </p>
            </div>

            {/* Account Role */}
            <div className="rounded-xl bg-purple-50 p-5">
              <div className="mb-3 flex items-center gap-2 text-purple-600">
                <ShieldCheck size={20} />
                <h3 className="font-semibold">Account Role</h3>
              </div>

              <p className="capitalize text-gray-800">
                {user?.role || 'Customer'}
              </p>
            </div>

          </div>

        </div>

      </main>

    </div>
  )
}

export default Dashboard
