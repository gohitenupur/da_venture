import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;
        const conn = await mongoose.connect(uri);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        // Per POLICY.md: No silent failures — log clearly but do NOT exit.
        // The server continues to run for frontend routes even without a DB.
        console.warn(`⚠️  MongoDB unavailable: ${error.message}`);
        console.warn('   Server will continue running without database functionality.');
        console.warn('   Install & start MongoDB locally, or set MONGO_URI in backend/.env');
    }
};
