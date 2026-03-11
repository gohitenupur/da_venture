import express from 'express';
import { getDashboardStats } from '../controllers/dashboardController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.route('/stats').get(protect, authorize('admin', 'auditor'), getDashboardStats);

export default router;
