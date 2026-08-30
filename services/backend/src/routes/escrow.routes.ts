import { Router } from 'express'
import { createEscrow, getEscrowStatus, confirmDelivery, releasePayment, disputeEscrow } from '../controllers/escrow.controller'

const router = Router()

/**
 * @route   POST /api/v1/escrow/create
 * @desc    Create new escrow transaction
 * @access  Private (Authenticated users)
 */
router.post('/create', createEscrow)

/**
 * @route   GET /api/v1/escrow/:id
 * @desc    Get escrow transaction status
 * @access  Private (Transaction participants)
 */
router.get('/:id', getEscrowStatus)

/**
 * @route   POST /api/v1/escrow/:id/confirm
 * @desc    Confirm delivery and release payment
 * @access  Private (Buyer)
 */
router.post('/:id/confirm', confirmDelivery)

/**
 * @route   POST /api/v1/escrow/:id/release
 * @desc    Manually release payment to seller
 * @access  Private (Admin/System)
 */
router.post('/:id/release', releasePayment)

/**
 * @route   POST /api/v1/escrow/:id/dispute
 * @desc    Open dispute for escrow transaction
 * @access  Private (Transaction participants)
 */
router.post('/:id/dispute', disputeEscrow)

export default router
