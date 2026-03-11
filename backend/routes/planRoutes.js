import express from 'express';
import { getPlans, createPlan, updatePlan } from '../controllers/planController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public route to get all active investment plans
router.route('/').get(getPlans);

// Protected routes (Admin only)
router.route('/')
    .post(protect, authorize('admin', 'auditor'), createPlan);

router.route('/:id')
    .put(protect, authorize('admin'), updatePlan);

export default router;
