import { Request, Response } from 'express'

interface EscrowTransaction {
  id: string
  buyerId: string
  sellerId: string
  productId: string
  amount: number
  fee: number
  status: 'pending' | 'in-escrow' | 'delivered' | 'completed' | 'disputed'
  paymentMethod: 'MTN_MOMO' | 'AIRTEL_MONEY'
  createdAt: Date
  updatedAt: Date
}

// Mock escrow storage - In production, use database
const escrows: Map<string, EscrowTransaction> = new Map()

export const createEscrow = async (req: Request, res: Response) => {
  try {
    const { buyerId, sellerId, productId, amount, paymentMethod } = req.body
    
    // Validate required fields
    if (!buyerId || !sellerId || !productId || !amount || !paymentMethod) {
      return res.status(400).json({
        success: false,
        message: 'Missing required fields'
      })
    }
    
    // Calculate escrow fee (2%)
    const fee = Math.round(amount * 0.02)
    
    const escrow: EscrowTransaction = {
      id: `ESC-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      buyerId,
      sellerId,
      productId,
      amount,
      fee,
      status: 'pending',
      paymentMethod,
      createdAt: new Date(),
      updatedAt: new Date()
    }
    
    escrows.set(escrow.id, escrow)
    
    // In production: Initiate MoMo/Airtel Money payment request here
    
    res.status(201).json({
      success: true,
      data: {
        ...escrow,
        message: 'Escrow created. Awaiting payment confirmation.'
      }
    })
  } catch (error) {
    console.error('Create escrow error:', error)
    res.status(500).json({
      success: false,
      message: 'Error creating escrow transaction'
    })
  }
}

export const getEscrowStatus = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const escrow = escrows.get(id)
    
    if (!escrow) {
      return res.status(404).json({
        success: false,
        message: 'Escrow transaction not found'
      })
    }
    
    res.json({
      success: true,
      data: escrow
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching escrow status'
    })
  }
}

export const confirmDelivery = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { buyerId } = req.body // From authenticated user
    
    const escrow = escrows.get(id)
    
    if (!escrow) {
      return res.status(404).json({
        success: false,
        message: 'Escrow transaction not found'
      })
    }
    
    if (escrow.buyerId !== buyerId) {
      return res.status(403).json({
        success: false,
        message: 'Unauthorized. Only buyer can confirm delivery.'
      })
    }
    
    if (escrow.status !== 'in-escrow' && escrow.status !== 'delivered') {
      return res.status(400).json({
        success: false,
        message: `Cannot confirm delivery. Current status: ${escrow.status}`
      })
    }
    
    // Update escrow status
    escrow.status = 'completed'
    escrow.updatedAt = new Date()
    escrows.set(id, escrow)
    
    // In production: Release payment to seller via MoMo/Airtel Money API
    
    res.json({
      success: true,
      data: {
        ...escrow,
        message: 'Delivery confirmed. Payment released to seller.'
      }
    })
  } catch (error) {
    console.error('Confirm delivery error:', error)
    res.status(500).json({
      success: false,
      message: 'Error confirming delivery'
    })
  }
}

export const releasePayment = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const escrow = escrows.get(id)
    
    if (!escrow) {
      return res.status(404).json({
        success: false,
        message: 'Escrow transaction not found'
      })
    }
    
    if (escrow.status !== 'completed') {
      return res.status(400).json({
        success: false,
        message: 'Payment can only be released for completed transactions'
      })
    }
    
    // In production: Process actual payment release
    
    res.json({
      success: true,
      data: {
        message: 'Payment released successfully',
        amount: escrow.amount - escrow.fee,
        fee: escrow.fee
      }
    })
  } catch (error) {
    console.error('Release payment error:', error)
    res.status(500).json({
      success: false,
      message: 'Error releasing payment'
    })
  }
}

export const disputeEscrow = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const { reason, description } = req.body
    
    const escrow = escrows.get(id)
    
    if (!escrow) {
      return res.status(404).json({
        success: false,
        message: 'Escrow transaction not found'
      })
    }
    
    if (['completed', 'disputed'].includes(escrow.status)) {
      return res.status(400).json({
        success: false,
        message: `Cannot dispute. Current status: ${escrow.status}`
      })
    }
    
    // Update escrow status
    escrow.status = 'disputed'
    escrow.updatedAt = new Date()
    escrows.set(id, escrow)
    
    // In production: Notify admin, freeze funds, start dispute resolution
    
    res.json({
      success: true,
      data: {
        ...escrow,
        message: 'Dispute opened. Our team will review within 24 hours.'
      }
    })
  } catch (error) {
    console.error('Dispute escrow error:', error)
    res.status(500).json({
      success: false,
      message: 'Error opening dispute'
    })
  }
}
