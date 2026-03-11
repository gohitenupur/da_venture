import Plan from '../models/Plan.js';
import Portfolio from '../models/Portfolio.js';
import { AppError } from '../middleware/errorHandler.js';

// @desc    Get all active plans
// @route   GET /api/plans
// @access  Public
export const getPlans = async (req, res, next) => {
    try {
        const plans = await Plan.find().sort({ createdAt: 1 });

        // Aggregate live metrics and map them into the plan data
        const dynamicPlans = await Promise.all(plans.map(async (plan) => {
            const portfolios = await Portfolio.find({ plan: plan._id, status: 'Active' })
                .populate('investor', '_id');

            // Calculate total mathematically
            let totalAUMNumber = 0;
            let totalInvested = 0;
            const uniqueInvestors = new Set();

            portfolios.forEach(port => {
                totalAUMNumber += (port.currentValue || 0);
                totalInvested += (port.investedAmount || 0);
                if (port.investor && port.investor._id) {
                    uniqueInvestors.add(port.investor._id.toString());
                }
            });

            // Calculate Average Return
            let avgReturnVal = 0;
            if (totalInvested > 0) {
                avgReturnVal = ((totalAUMNumber - totalInvested) / totalInvested) * 100;
            }
            const avgReturn = avgReturnVal > 0
                ? `+${avgReturnVal.toFixed(1)}%`
                : `${avgReturnVal.toFixed(1)}%`;

            return {
                ...plan.toObject(),
                activeInvestors: uniqueInvestors.size,
                totalAUMNumber, // The true number value we'll pass to frontend
                avgReturn
            };
        }));

        res.status(200).json({
            success: true,
            count: dynamicPlans.length,
            data: dynamicPlans
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create a new investment plan
// @route   POST /api/plans
// @access  Private/Admin
export const createPlan = async (req, res, next) => {
    try {
        const plan = await Plan.create(req.body);

        res.status(201).json({
            success: true,
            data: plan
        });
    } catch (error) {
        if (error.code === 11000) {
            return next(new AppError('A plan with this name already exists', 400));
        }
        next(error);
    }
};

// @desc    Update a plan
// @route   PUT /api/plans/:id
// @access  Private/Admin
export const updatePlan = async (req, res, next) => {
    try {
        const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        if (!plan) {
            return next(new AppError('Plan not found', 404));
        }

        res.status(200).json({
            success: true,
            data: plan
        });
    } catch (error) {
        next(error);
    }
};
