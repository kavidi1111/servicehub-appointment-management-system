
import { useState } from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import {
  CalendarCheck,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
} from 'lucide-react'

function Register() {
  const [showPassword, setShowPassword] = useState(false)
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Register user through Backend API
  const handleRegister = async (event) => {
    event.preventDefault()

    setError('')
    setSuccess('')

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError('Please fill in all fields.')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(email)) {
      setError('Please enter a valid email address.')
      return
    }

    if (password.length < 8) {
      setError('Password must be at least 8 characters.')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    try {
      setLoading(true)

      const response = await axios.post(
        'http://localhost:5000/api/users/register',
        {
          name: fullName.trim(),
          email: email.trim(),
          password: password
        }
      )

      setSuccess(response.data.message || 'Registration successful!')

      setFullName('')
      setEmail('')
      setPassword('')
      setConfirmPassword('')

    } catch (error) {
      const responseData = error.response?.data

      if (responseData?.errors?.length) {
        setError(responseData.errors.map(item => item.message).join(', '))
      } else {
        setError(responseData?.message || 'Registration failed. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-purple-50 px-4 py-12">

      <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl shadow-purple-100 sm:p-10">

        {/* Logo */}
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <div className="rounded-xl bg-purple-600 p-3 text-white">
            <CalendarCheck size={25} />
          </div>

          <span className="text-2xl font-bold">
            Service<span className="text-purple-600">Hub</span>
          </span>
        </Link>

        {/* Heading */}
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">
            Create Account
          </h1>

          <p className="mt-2 text-gray-500">
            Join ServiceHub and book your services.
          </p>
        </div>

        {/* Registration Form */}
        <form onSubmit={handleRegister} className="mt-8 space-y-5">

          {/* Full Name */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Full Name
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-purple-500">
              <User size={19} className="text-gray-400" />

              <input
                type="text"
                value={fullName}
                onChange={(event) => setFullName(event.target.value)}
                placeholder="Enter your full name"
                required
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Email Address
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-purple-500">
              <Mail size={19} className="text-gray-400" />

              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                required
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-purple-500">
              <Lock size={19} className="text-gray-400" />

              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Create a password"
                required
                minLength={8}
                className="w-full outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-purple-600"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? (
                  <EyeOff size={19} />
                ) : (
                  <Eye size={19} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="mb-2 block text-sm font-semibold text-gray-700">
              Confirm Password
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-gray-200 px-4 py-3 focus-within:border-purple-500">
              <Lock size={19} className="text-gray-400" />

              <input
                type="password"
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                placeholder="Re-enter your password"
                required
                className="w-full outline-none"
              />
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-600">
              {error}
            </div>
          )}

          {/* Success Message */}
          {success && (
            <div className="rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
              {success}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-purple-600 py-3.5 font-semibold text-white transition hover:bg-purple-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Creating Account...' : 'Create Account'}
            {!loading && <ArrowRight size={18} />}
          </button>

        </form>

        {/* Login Link */}
        <p className="mt-7 text-center text-sm text-gray-500">
          Already have an account?{' '}

          <Link
            to="/login"
            className="font-semibold text-purple-600 hover:underline"
          >
            Sign In
          </Link>
        </p>

        {/* Home Link */}
        <Link
          to="/"
          className="mt-6 block text-center text-sm text-gray-500 hover:text-purple-600"
        >
          ← Back to Home
        </Link>

      </div>
    </div>
  )
}

export default Register
