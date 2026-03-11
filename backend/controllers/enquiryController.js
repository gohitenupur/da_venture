import Enquiry from '../models/Enquiry.js';
import { AppError } from '../middleware/errorHandler.js';

// @desc    Create a new enquiry
// @route   POST /api/enquiries
// @access  Public
export const createEnquiry = async (req, res, next) => {
    try {
        const { name, email, phone, amount, message } = req.body;

        if (!name || !email) {
            return next(new AppError('Name and email are required fields.', 400));
        }

        const enquiry = await Enquiry.create({
            name,
            email,
            phone,
            amount,
            message
        });

        res.status(201).json({
            success: true,
            message: 'Enquiry submitted successfully.',
            data: enquiry
        });
    } catch (error) {
        if (error.code === 11000) {
            return next(new AppError('An enquiry with this email already exists.', 400));
        }
        if (error.name === 'ValidationError') {
            const messages = Object.values(error.errors).map(val => val.message);
            return next(new AppError(messages.join('. '), 400));
        }
        next(error);
    }
};

// @desc    Get all enquiries
// @route   GET /api/enquiries
// @access  Private/Admin
export const getEnquiries = async (req, res, next) => {
    try {
        const enquiries = await Enquiry.find().sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: enquiries.length,
            data: enquiries
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update enquiry status
// @route   PUT /api/enquiries/:id/status
// @access  Private/Admin
export const updateEnquiryStatus = async (req, res, next) => {
    try {
        const { status } = req.body;
        const validStatuses = ['new', 'contacted', 'converted'];

        if (!validStatuses.includes(status)) {
            return next(new AppError('Invalid status value', 400));
        }

        const enquiry = await Enquiry.findById(req.params.id);

        if (!enquiry) {
            return next(new AppError('Enquiry not found', 404));
        }

        enquiry.status = status;
        await enquiry.save();

        res.status(200).json({
            success: true,
            data: enquiry
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete an enquiry
// @route   DELETE /api/enquiries/:id
// @access  Private/Admin
export const deleteEnquiry = async (req, res, next) => {
    try {
        const enquiry = await Enquiry.findById(req.params.id);

        if (!enquiry) {
            return next(new AppError('Enquiry not found', 404));
        }

        await enquiry.deleteOne();

        res.status(200).json({
            success: true,
            data: {}
        });
    } catch (error) {
        next(error);
    }
};
