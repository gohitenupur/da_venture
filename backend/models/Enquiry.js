import mongoose from 'mongoose';

const enquirySchema = new mongoose.Schema({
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
    amount: {
        type: String, // String to handle format like "₹ 1,00,000" or just numbers
        default: 'Not specified'
    },
    message: {
        type: String,
        trim: true
    },
    status: {
        type: String,
        enum: ['new', 'contacted', 'converted'],
        default: 'new'
    },
    // We can attach a specific plan they are inquiring about
    plan: {
        type: String,
        default: 'General'
    }
}, {
    timestamps: true // Automatically adds createdAt and updatedAt fields
});

const Enquiry = mongoose.model('Enquiry', enquirySchema);
export default Enquiry;
