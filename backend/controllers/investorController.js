import Investor from '../models/Investor.js';
import Portfolio from '../models/Portfolio.js';
import Enquiry from '../models/Enquiry.js';
import Plan from '../models/Plan.js';
import { AppError } from '../middleware/errorHandler.js';

// @desc    Get all investors
// @route   GET /api/investors
// @access  Private/Admin
export const getInvestors = async (req, res, next) => {
    try {
        const investors = await Investor.find().sort({ createdAt: -1 });

        // Let's also attach their total AUM from their portfolios
        const investorsWithAum = await Promise.all(investors.map(async (inv) => {
            const portfolios = await Portfolio.find({ investor: inv._id });
            const totalAUM = portfolios.reduce((acc, port) => acc + port.currentValue, 0);
            return {
                ...inv.toObject(),
                totalAUM
            };
        }));

        res.status(200).json({
            success: true,
            count: investorsWithAum.length,
            data: investorsWithAum
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single investor details (with Portfolio)
// @route   GET /api/investors/:id
// @access  Private/Admin
export const getInvestor = async (req, res, next) => {
    try {
        const investor = await Investor.findById(req.params.id);

        if (!investor) {
            return next(new AppError('Investor not found', 404));
        }

        const portfolios = await Portfolio.find({ investor: investor._id }).populate('plan', 'name targetReturn');

        res.status(200).json({
            success: true,
            data: {
                investor,
                portfolios
            }
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create new investor (Usually from an enquiry conversion)
// @route   POST /api/investors
// @access  Private/Admin
export const createInvestor = async (req, res, next) => {
    try {
        const { name, email, phone, kycStatus, riskProfile, panNumber, enquiryId } = req.body;

        const existingInvestor = await Investor.findOne({ email });
        if (existingInvestor) {
            return next(new AppError('An investor with this email already exists', 400));
        }

        const investor = await Investor.create({
            name, email, phone, kycStatus, riskProfile, panNumber, enquiryId
        });

        // Optionally, if an enquiryId was passed, update that enquiry's status to converted
        if (enquiryId) {
            await Enquiry.findByIdAndUpdate(enquiryId, { status: 'converted' });
        }

        res.status(201).json({
            success: true,
            data: investor
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update investor (KYC, Risk Profile, Notes)
// @route   PUT /api/investors/:id
// @access  Private/Admin
export const updateInvestor = async (req, res, next) => {
    try {
        let investor = await Investor.findById(req.params.id);

        if (!investor) {
            return next(new AppError('Investor not found', 404));
        }

        const { kycStatus, riskProfile, note } = req.body;

        if (kycStatus) investor.kycStatus = kycStatus;
        if (riskProfile) investor.riskProfile = riskProfile;
        if (note) {
            if (!investor.notes) {
                investor.notes = [];
            }
            investor.notes.push({ text: note, author: req.user?.name || 'Admin' });
        }

        await investor.save();

        res.status(200).json({
            success: true,
            data: investor
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Add a portfolio investment for an investor
// @route   POST /api/investors/:id/portfolio
// @access  Private/Admin
export const addPortfolio = async (req, res, next) => {
    try {
        const { planId, investedAmount } = req.body;
        const investorId = req.params.id;

        const investor = await Investor.findById(investorId);
        const plan = await Plan.findById(planId);

        if (!investor || !plan) {
            return next(new AppError('Investor or Plan not found', 404));
        }

        const portfolio = await Portfolio.create({
            investor: investorId,
            plan: planId,
            investedAmount: Number(investedAmount),
            currentValue: Number(investedAmount) // Starts same as invested
        });

        res.status(201).json({
            success: true,
            data: portfolio
        });
    } catch (error) {
        next(error);
    }
};
