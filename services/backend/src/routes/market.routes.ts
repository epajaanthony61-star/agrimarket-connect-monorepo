import { Router } from 'express'
import { getMarketPrices, getMarketById, getAllMarkets } from '../controllers/market.controller'

const router = Router()

/**
 * @route   GET /api/v1/markets
 * @desc    Get all markets
 * @access  Public
 */
router.get('/', getAllMarkets)

/**
 * @route   GET /api/v1/markets/:id
 * @desc    Get market by ID
 * @access  Public
 */
router.get('/:id', getMarketById)

/**
 * @route   GET /api/v1/markets/:id/prices
 * @desc    Get current prices for a market
 * @access  Public
 */
router.get('/:id/prices', getMarketPrices)

export default router
