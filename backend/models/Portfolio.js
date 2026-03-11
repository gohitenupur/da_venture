import mongoose from 'mongoose';

const portfolioSchema = new mongoose.Schema({
    investor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Investor',
        required: true
    },
    plan: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plan',
        required: true
    },
    investedAmount: {
        type: Number,
        required: true,
        default: 0
    },
    currentValue: {
        type: Number,
        default: 0
    },
    startDate: {
        type: Date,
        default: Date.now
    },
    status: {
        type: String,
        enum: ['Active', 'Closed', 'Paused'],
        default: 'Active'
    },
    returns: {
        absolute: { type: Number, default: 0 },
        percentage: { type: Number, default: 0 }
    }
}, {
    timestamps: true
});

const Portfolio = mongoose.model('Portfolio', portfolioSchema);
export default Portfolio;
