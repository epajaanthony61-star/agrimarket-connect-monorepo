import { Request, Response } from 'express'

interface MarketPrice {
  productId: string
  productName: string
  price: number
  unit: string
  change24h: number
  lastUpdated: Date
}

interface Market {
  id: string
  name: string
  location: string
  type: 'wholesale' | 'retail' | 'mixed'
  operatingHours: string
}

// Mock data - In production, this would come from database/scraper
const markets: Market[] = [
  {
    id: 'owino',
    name: 'Owino Market',
    location: 'Kampala Central',
    type: 'mixed',
    operatingHours: '6:00 AM - 8:00 PM'
  },
  {
    id: 'nakasero',
    name: 'Nakasero Market',
    location: 'Nakasero Hill, Kampala',
    type: 'retail',
    operatingHours: '5:00 AM - 7:00 PM'
  }
]

const currentPrices: Record<string, MarketPrice[]> = {
  owino: [
    { productId: 'tomato', productName: 'Tomatoes', price: 2500, unit: 'kg', change24h: 5.2, lastUpdated: new Date() },
    { productId: 'onion', productName: 'Onions', price: 3200, unit: 'kg', change24h: 2.1, lastUpdated: new Date() },
    { productId: 'potato', productName: 'Irish Potatoes', price: 2800, unit: 'kg', change24h: -1.5, lastUpdated: new Date() },
    { productId: 'cabbage', productName: 'Cabbage', price: 1500, unit: 'head', change24h: 0, lastUpdated: new Date() },
    { productId: 'matooke', productName: 'Matooke', price: 2000, unit: 'bunch', change24h: 3.8, lastUpdated: new Date() }
  ],
  nakasero: [
    { productId: 'tomato', productName: 'Tomatoes', price: 2700, unit: 'kg', change24h: 4.5, lastUpdated: new Date() },
    { productId: 'onion', productName: 'Onions', price: 3400, unit: 'kg', change24h: 1.8, lastUpdated: new Date() },
    { productId: 'potato', productName: 'Irish Potatoes', price: 3000, unit: 'kg', change24h: -0.5, lastUpdated: new Date() },
    { productId: 'cabbage', productName: 'Cabbage', price: 1600, unit: 'head', change24h: 0, lastUpdated: new Date() },
    { productId: 'matooke', productName: 'Matooke', price: 1800, unit: 'bunch', change24h: 2.1, lastUpdated: new Date() }
  ]
}

export const getAllMarkets = async (req: Request, res: Response) => {
  try {
    res.json({
      success: true,
      data: markets
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching markets'
    })
  }
}

export const getMarketById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const market = markets.find(m => m.id === id)
    
    if (!market) {
      return res.status(404).json({
        success: false,
        message: 'Market not found'
      })
    }
    
    res.json({
      success: true,
      data: market
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching market'
    })
  }
}

export const getMarketPrices = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const prices = currentPrices[id]
    
    if (!prices) {
      return res.status(404).json({
        success: false,
        message: 'Market prices not found'
      })
    }
    
    res.json({
      success: true,
      data: {
        marketId: id,
        prices,
        lastUpdated: new Date().toISOString()
      }
    })
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching market prices'
    })
  }
}
