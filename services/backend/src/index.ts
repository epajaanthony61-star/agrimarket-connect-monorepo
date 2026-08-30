import express, { Application } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import dotenv from 'dotenv'

import marketRoutes from './routes/market.routes'
import productRoutes from './routes/product.routes'
import escrowRoutes from './routes/escrow.routes'
import userRoutes from './routes/user.routes'
import pestDetectionRoutes from './routes/pestDetection.routes'
import ussdRoutes from './routes/ussd.routes'

dotenv.config()

const app: Application = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(helmet())
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/v1/markets', marketRoutes)
app.use('/api/v1/products', productRoutes)
app.use('/api/v1/escrow', escrowRoutes)
app.use('/api/v1/users', userRoutes)
app.use('/api/v1/pest-detection', pestDetectionRoutes)
app.use('/api/v1/ussd', ussdRoutes)

// Error handling middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack)
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal server error'
  })
})

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  })
})

app.listen(PORT, () => {
  console.log(`🚀 Agrimarket API server running on port ${PORT}`)
  console.log(`📍 Health check: http://localhost:${PORT}/health`)
})

export default app
