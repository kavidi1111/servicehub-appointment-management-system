
const express = require('express')
const cors = require('cors')
const dotenv = require('dotenv')
const connectDB = require('./config/db')

dotenv.config()

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Import routes
const userRoutes = require('./routes/userRoutes')
const businessRoutes = require('./routes/businessRoutes')
const serviceRoutes = require('./routes/serviceRoutes')
const staffRoutes = require('./routes/staffRoutes')
const appointmentRoutes = require('./routes/appointmentRoutes')

// API Routes
app.use('/api/users', userRoutes)
app.use('/api/businesses', businessRoutes)
app.use('/api/services', serviceRoutes)
app.use('/api/staff', staffRoutes)
app.use('/api/appointments', appointmentRoutes)

// Test API route
app.get('/', (req, res) => {
  res.send('Welcome to ServiceHub Backend API!')
})

const PORT = process.env.PORT || 5000

// Connect Database and Start Server
const startServer = async () => {
  await connectDB()

  app.listen(PORT, () => {
    console.log(`ServiceHub server running on port ${PORT}`)
  })
}

startServer()
