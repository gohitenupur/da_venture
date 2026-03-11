import express from 'express';
import { createEnquiry, getEnquiries, updateEnquiryStatus, deleteEnquiry } from '../controllers/enquiryController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// Public route to submit an enquiry from the landing page
router.route('/').post(createEnquiry);

// Protected routes (Admin only)
router.route('/').get(protect, authorize('admin', 'auditor'), getEnquiries);

router.route('/:id/status').put(protect, authorize('admin'), updateEnquiryStatus);

router.route('/:id').delete(protect, authorize('admin'), deleteEnquiry);

export default router;
