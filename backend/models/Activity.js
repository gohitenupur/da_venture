import mongoose from 'mongoose';

const activitySchema = new mongoose.Schema({
    action: {
        type: String,
        required: true,
        trim: true
    },
    type: {
        type: String,
        enum: ['enquiry', 'kyc', 'plan', 'report'],
        required: true
    },
    time: {
        type: String, // String representation since we just mock times like "10 mins ago" for now in frontend, or ISO date
        required: true
    },
    performedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true
});

const Activity = mongoose.model('Activity', activitySchema);
export default Activity;
