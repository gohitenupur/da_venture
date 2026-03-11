import express from 'express';
import {
    getInvestors,
    getInvestor,
    createInvestor,
    updateInvestor,
    addPortfolio
} from '../controllers/investorController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

// All routes are protected for Admin/Auditor
router.use(protect);
router.use(authorize('admin', 'auditor'));

router.route('/')
    .get(getInvestors)
    .post(createInvestor);

router.route('/:id')
    .get(getInvestor)
    .put(updateInvestor);

router.route('/:id/portfolio')
    .post(addPortfolio);

export default router;
