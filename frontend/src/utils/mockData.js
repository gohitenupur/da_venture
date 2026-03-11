/**
 * mockData.js – Comprehensive mock dataset reflecting DA Ventures Policy.
 * Per DOCUMENTATION.md: always keep mock data in sync with Policy.
 */

export const stats = [
    { label: 'Assets Under Advisory', value: '₹500 Cr+', icon: '📈' },
    { label: 'Years of Excellence', value: '15+', icon: '🏆' },
    { label: 'Happy Investors', value: '2,000+', icon: '👥' },
    { label: 'Annual Returns (avg)', value: '18–24%', icon: '💰' },
];

export const plans = [
    {
        id: 1,
        name: 'Growth Plan',
        minInvestment: '₹5,00,000',
        targetReturn: '18% p.a.',
        tenure: '3 Years',
        riskLevel: 'Moderate',
        highlight: false,
        features: [
            'Diversified equity portfolio',
            'Quarterly performance reports',
            'Dedicated relationship manager',
            'SEBI-compliant structure',
        ],
    },
    {
        id: 2,
        name: 'Wealth Builder',
        minInvestment: '₹25,00,000',
        targetReturn: '22% p.a.',
        tenure: '5 Years',
        riskLevel: 'Moderate-High',
        highlight: true,
        features: [
            'Curated PMS portfolio',
            'Monthly investor calls',
            'Priority deal access',
            'Tax-optimised structure',
            'Dedicated analyst team',
        ],
    },
    {
        id: 3,
        name: 'Elite Capital',
        minInvestment: '₹1,00,00,000',
        targetReturn: '24%+ p.a.',
        tenure: '7 Years',
        riskLevel: 'High',
        highlight: false,
        features: [
            'Bespoke family office services',
            'Pre-IPO deal flow access',
            'Real estate syndication',
            'Offshore investment advisory',
            'Quarterly board briefings',
        ],
    },
];

export const team = [
    {
        id: 1,
        name: 'Ananya Singh',
        role: 'Founder & Managing Director',
        bio: '20+ years in private equity and venture capital across India and SEA.',
    },
    {
        id: 2,
        name: 'Rohan Mehta',
        role: 'Chief Investment Officer',
        bio: 'Ex-Goldman Sachs. Specialises in mid-cap growth equity and structured products.',
    },
    {
        id: 3,
        name: 'Priya Kapoor',
        role: 'Head of Compliance & Risk',
        bio: 'SEBI-registered legal expert with deep expertise in regulatory frameworks.',
    },
];

export const faqs = [
    {
        q: 'Is DA Ventures SEBI registered?',
        a: 'DA Ventures operates as a SEBI-registered Investment Advisor. All advisory services are rendered in strict compliance with applicable SEBI (Investment Advisers) Regulations.',
    },
    {
        q: 'What is the minimum investment amount?',
        a: 'Our Growth Plan starts at ₹5,00,000. Please consult our team for a plan matched to your financial profile.',
    },
    {
        q: 'Are returns guaranteed?',
        a: 'No. All investments are subject to market risks. Past performance is not indicative of future results. We provide transparent projections, not guarantees.',
    },
    {
        q: 'How do I get started?',
        a: 'Submit your interest via the contact form and our relationship manager will reach out within 24 business hours for an introductory consultation.',
    },
];
