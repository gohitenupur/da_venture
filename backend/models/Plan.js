import mongoose from 'mongoose';

const planSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    riskLevel: {
        type: String,
        enum: ['Low', 'Moderate', 'High', 'Very High'],
        required: true
    },
    minInvestment: {
        type: String, // E.g., "₹ 50 Lakhs"
        required: true
    },
    targetReturn: {
        type: String, // E.g., "12-15% p.a."
        required: true
    },
    tenure: {
        type: String, // E.g., "3+ Years"
        required: true
    },
    features: [{
        type: String
    }],
    highlight: {
        type: Boolean,
        default: false
    },
    // Admin Metrics
    activeInvestors: {
        type: Number,
        default: 0
    },
    totalAUM: {
        type: String, // E.g., "₹ 310 Cr"
        default: '₹ 0'
    },
    avgReturn: {
        type: String, // E.g., "+18.4%"
        default: '0.0%'
    }
}, {
    timestamps: true
});

const Plan = mongoose.model('Plan', planSchema);
export default Plan;
