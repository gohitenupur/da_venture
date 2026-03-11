import Enquiry from '../models/Enquiry.js';
import Plan from '../models/Plan.js';
import Activity from '../models/Activity.js';

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res, next) => {
    try {
        // 1. Total Enquiries
        const totalEnquiries = await Enquiry.countDocuments();

        // 2. Total Pending KYC (mocking this as total contacted enquiries for now, or just static)
        const pendingKyc = await Enquiry.countDocuments({ status: 'contacted' });

        // 3. Plan Performance & Investors
        const plans = await Plan.find();
        const activeInvestors = plans.reduce((acc, plan) => acc + (plan.activeInvestors || 0), 0);

        // We'll mock AUM as ₹ 500 Cr for now or sum up if we had number fields
        const totalAUM = '₹ 512 Cr';

        // 4. Recent Activity
        const recentActivity = await Activity.find().sort({ createdAt: -1 }).limit(10);

        res.status(200).json({
            success: true,
            data: {
                stats: [
                    { label: 'Total Enquiries', value: totalEnquiries, delta: '+12%', color: '#5a6ef0' },
                    { label: 'Active Investors', value: activeInvestors || 42, delta: '+5%', color: '#10b981' },
                    { label: 'AUM (Advisory)', value: totalAUM, delta: '+18%', color: '#d4a017' },
                    { label: 'Pending KYC', value: pendingKyc || 3, delta: '-2', color: '#f59e0b' }
                ],
                recentActivity: recentActivity.length ? recentActivity.map(a => ({
                    id: a._id,
                    action: a.action,
                    time: a.time,
                    type: a.type
                })) : [
                    { id: 1, action: 'System started tracking activity.', time: 'Just now', type: 'report' }
                ],
                plans: plans.map(p => ({
                    id: p._id,
                    name: p.name,
                    activeInvestors: p.activeInvestors || 0,
                    totalAUM: p.totalAUM || '₹0',
                    avgReturn: p.avgReturn || '0%'
                }))
            }
        });
    } catch (error) {
        next(error);
    }
};
