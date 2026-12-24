
import { Routes, Route, Navigate } from 'react-router-dom'

import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import MyBusiness from './pages/MyBusiness'
import ManageServices from './pages/ManageServices'
import ManageStaff from './pages/ManageStaff'
import BookAppointment from './pages/BookAppointment'
import MyAppointments from './pages/MyAppointments'
import ManageAppointments from './pages/ManageAppointments'

import ProtectedRoute from './components/ProtectedRoute'
import RoleBasedRoute from './components/RoleBasedRoute'

import DashboardRedirect from './pages/DashboardRedirect'

import CustomerDashboard from './pages/dashboards/CustomerDashboard'
import BusinessOwnerDashboard from './pages/dashboards/BusinessOwnerDashboard'
import StaffDashboard from './pages/dashboards/StaffDashboard'
import AdminDashboard from './pages/dashboards/AdminDashboard'

function App() {
  return (
    <Routes>

      {/* Public Routes */}
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>

        <Route path="/dashboard" element={<DashboardRedirect />} />

        {/* Customer Dashboard */}
        <Route
          path="/customer-dashboard"
          element={
            <RoleBasedRoute allowedRoles={['customer']}>
              <CustomerDashboard />
            </RoleBasedRoute>
          }
        />

        {/* Book Appointment Route */}
        <Route
          path="/book-appointment"
          element={
            <RoleBasedRoute allowedRoles={['customer']}>
              <BookAppointment />
            </RoleBasedRoute>
          }
        />

        {/* My Appointments Route */}
        <Route
          path="/my-appointments"
          element={
            <RoleBasedRoute allowedRoles={['customer']}>
              <MyAppointments />
            </RoleBasedRoute>
          }
        />

        {/* Business Owner Dashboard */}
        <Route
          path="/business-owner-dashboard"
          element={
            <RoleBasedRoute allowedRoles={['business_owner']}>
              <BusinessOwnerDashboard />
            </RoleBasedRoute>
          }
        />

        {/* My Business Route */}
        <Route
          path="/my-businesses"
          element={
            <RoleBasedRoute allowedRoles={['business_owner']}>
              <MyBusiness />
            </RoleBasedRoute>
          }
        />

        {/* Manage Services Route */}
        <Route
          path="/my-services"
          element={
            <RoleBasedRoute allowedRoles={['business_owner']}>
              <ManageServices />
            </RoleBasedRoute>
          }
        />

        {/* Manage Staff Route */}
        <Route
          path="/my-staff"
          element={
            <RoleBasedRoute allowedRoles={['business_owner']}>
              <ManageStaff />
            </RoleBasedRoute>
          }
        />

        {/* Manage Appointments Route */}
        <Route
          path="/manage-appointments"
          element={
            <RoleBasedRoute allowedRoles={['business_owner']}>
              <ManageAppointments />
            </RoleBasedRoute>
          }
        />

        {/* Staff Dashboard */}
        <Route
          path="/staff-dashboard"
          element={
            <RoleBasedRoute allowedRoles={['staff']}>
              <StaffDashboard />
            </RoleBasedRoute>
          }
        />

        {/* Admin Dashboard */}
        <Route
          path="/admin-dashboard"
          element={
            <RoleBasedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </RoleBasedRoute>
          }
        />

      </Route>

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/" replace />} />

    </Routes>
  )
}

export default App
