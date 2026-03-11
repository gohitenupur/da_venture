import mongoose from 'mongoose';

const investorSchema = new mongoose.Schema({
    enquiryId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Enquiry',
        default: null
    },
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true
    },
    email: {
        type: String,
        required: [true, 'Email is required'],
        unique: true,
        trim: true,
        lowercase: true,
        match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please fill a valid email address']
    },
    phone: {
        type: String,
        trim: true
    },
    kycStatus: {
        type: String,
        enum: ['Pending', 'Submitted', 'Verified', 'Rejected'],
        default: 'Pending'
    },
    riskProfile: {
        type: String,
        enum: ['Not Assessed', 'Low', 'Moderate', 'High', 'Very High'],
        default: 'Not Assessed'
    },
    panNumber: {
        type: String,
        trim: true,
        uppercase: true,
        sparse: true // allows unique nulls
    },
    notes: [{
        text: String,
        date: { type: Date, default: Date.now },
        author: String
    }]
}, {
    timestamps: true
});

const Investor = mongoose.model('Investor', investorSchema);
export default Investor;
