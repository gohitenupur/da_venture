/**
 * adminMockData.js – Admin panel mock data (aligned with POLICY.md / DOCUMENTATION.md)
 * Simulates: enquiries, plan stats, recent activity, user roles.
 */

export const adminStats = [
    { label: 'Total Enquiries', value: '348', delta: '+12 this week', icon: '📩', color: '#5a6ef0' },
    { label: 'Active Investors', value: '2,041', delta: '+24 this month', icon: '👥', color: '#10b981' },
    { label: 'AUM (Advisory)', value: '₹512 Cr', delta: '+₹8 Cr MoM', icon: '📈', color: '#d4a017' },
    { label: 'Pending KYC', value: '17', delta: '3 urgent', icon: '⏳', color: '#ef4444' },
];

export const enquiries = [
    { id: 1, name: 'Ramesh Gupta', email: 'ramesh@email.com', phone: '9820000001', plan: 'Wealth Builder', amount: '₹50L', status: 'new', date: '2026-03-05' },
    { id: 2, name: 'Sunita Sharma', email: 'sunita@email.com', phone: '9820000002', plan: 'Growth Plan', amount: '₹10L', status: 'contacted', date: '2026-03-04' },
    { id: 3, name: 'Vikram Malhotra', email: 'vikram@email.com', phone: '9820000003', plan: 'Elite Capital', amount: '₹1.5Cr', status: 'converted', date: '2026-03-03' },
    { id: 4, name: 'Pooja Iyer', email: 'pooja@email.com', phone: '9820000004', plan: 'Growth Plan', amount: '₹7L', status: 'new', date: '2026-03-05' },
    { id: 5, name: 'Arjun Nair', email: 'arjun@email.com', phone: '9820000005', plan: 'Wealth Builder', amount: '₹30L', status: 'contacted', date: '2026-03-02' },
    { id: 6, name: 'Deepa Menon', email: 'deepa@email.com', phone: '9820000006', plan: 'Elite Capital', amount: '₹2Cr', status: 'converted', date: '2026-03-01' },
];

export const recentActivity = [
    { id: 1, action: 'New enquiry from Ramesh Gupta', time: '10 mins ago', type: 'enquiry' },
    { id: 2, action: 'KYC approved for Deepa Menon', time: '45 mins ago', type: 'kyc' },
    { id: 3, action: 'Pooja Iyer submitted contact form', time: '1 hour ago', type: 'enquiry' },
    { id: 4, action: 'Investment plan updated: Elite Capital', time: '3 hours ago', type: 'plan' },
    { id: 5, action: 'Monthly report sent to 2,041 investors', time: '1 day ago', type: 'report' },
];

export const adminPlans = [
    { id: 1, name: 'Growth Plan', activeInvestors: 1240, totalAUM: '₹85 Cr', avgReturn: '18.2%', status: 'active' },
    { id: 2, name: 'Wealth Builder', activeInvestors: 620, totalAUM: '₹310 Cr', avgReturn: '21.8%', status: 'active' },
    { id: 3, name: 'Elite Capital', activeInvestors: 181, totalAUM: '₹117 Cr', avgReturn: '23.5%', status: 'active' },
];
