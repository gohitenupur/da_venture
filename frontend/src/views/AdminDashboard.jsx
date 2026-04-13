import React, { useState, useEffect } from 'react'
import {
    RiMailLine, RiUserAddLine, RiBarChartLine,
    RiShieldCheckLine, RiFileListLine,
    RiArrowUpLine, RiArrowDownLine, RiErrorWarningLine
} from 'react-icons/ri'
import { adminStats as mockStats, recentActivity as mockActivity, adminPlans as mockPlans } from '../utils/adminMockData'

const typeIcons = {
    enquiry: RiMailLine,
    kyc: RiShieldCheckLine,
    plan: RiBarChartLine,
    report: RiFileListLine,
}
const typeColors = { enquiry: '#5a6ef0', kyc: '#10b981', plan: '#d4a017', report: '#7c3aed' }

const statIcons = {
    'Total Enquiries': RiMailLine,
    'Active Investors': RiUserAddLine,
    'AUM (Advisory)': RiBarChartLine,
    'Pending KYC': RiShieldCheckLine,
}

function StatCard({ label, value, delta, color }) {
    const Icon = statIcons[label] || RiBarChartLine
    return (
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}20`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={20} color={color} />
                </div>
                <span style={{ background: `${color}20`, color, fontSize: '0.7rem', fontWeight: 600, padding: '0.2rem 0.6rem', borderRadius: 100, border: `1px solid ${color}40` }}>{delta}</span>
            </div>
            <div>
                <div style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 800, fontSize: '1.75rem', lineHeight: 1 }}>{value}</div>
                <div style={{ color: 'var(--subtle-text)', fontSize: '0.78rem', fontWeight: 500, marginTop: '0.25rem' }}>{label}</div>
            </div>
        </div>
    )
}

function ActivityItem({ action, time, type }) {
    const Icon = typeIcons[type] || RiFileListLine
    const color = typeColors[type] || 'var(--text-muted)'
    return (
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem', padding: '0.875rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: `${color}20`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={16} color={color} />
            </div>
            <div style={{ flex: 1 }}>
                <p style={{ color: '#e5e7eb', fontSize: '0.84rem', margin: 0, lineHeight: 1.5 }}>{action}</p>
                <p style={{ color: 'var(--subtle-text)', fontSize: '0.72rem', margin: '0.2rem 0 0' }}>{time}</p>
            </div>
        </div>
    )
}

export default function AdminDashboard() {
    const [stats, setStats] = useState(mockStats)
    const [recent, setRecent] = useState(mockActivity)
    const [plans, setPlans] = useState(mockPlans)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const token = localStorage.getItem('da_admin_token')
                const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/dashboard/stats` : 'http://localhost:5000/api/dashboard/stats'
                const res = await fetch(url, { headers: { 'Authorization': `Bearer ${token}` } })
                if (res.status === 401) {
                    localStorage.removeItem('da_admin_token')
                    window.location.reload()
                    return
                }
                const data = await res.json()
                if (data.success && data.data) {
                    setStats(data.data.stats)
                    setRecent(data.data.recentActivity)
                    if (data.data.plans && data.data.plans.length > 0) {
                        setPlans(data.data.plans)
                    }
                } else {
                    setError('Failed to load real dashboard data, using mock data.')
                }
            } catch (err) {
                setError('Error connecting to Server.')
            } finally {
                setLoading(false)
            }
        }
        fetchDashboardData()
    }, [])

    return (
        <div className="animate-fade-in">
            {error && <div style={{ marginBottom: '1rem', padding: '0.75rem', borderRadius: 8, background: 'rgba(239,68,68,0.1)', color: '#f87171', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><RiErrorWarningLine /> {error}</div>}
            {/* Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
                {stats.map(s => <StatCard key={s.label} {...s} />)}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: '1.25rem' }}>
                {/* Plan Performance */}
                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RiBarChartLine size={18} color="#7b95f6" /> Plan Performance
                    </h3>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr>
                                {['Plan', 'Investors', 'AUM', 'Return'].map(h => (
                                    <th key={h} style={{ color: 'var(--subtle-text)', fontSize: '0.72rem', fontWeight: 600, textAlign: 'left', padding: '0 0 0.75rem', borderBottom: '1px solid rgba(255,255,255,0.07)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {plans.map((plan, i) => (
                                <tr key={plan.id || i}>
                                    <td style={{ color: 'var(--text-heading)', fontSize: '0.84rem', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{plan.name}</td>
                                    <td style={{ color: '#d1d5db', fontSize: '0.84rem', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{plan.activeInvestors}</td>
                                    <td style={{ color: '#d1d5db', fontSize: '0.84rem', padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>{plan.totalAUM}</td>
                                    <td style={{ padding: '0.75rem 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                                        <span style={{ color: '#10b981', fontWeight: 700, fontSize: '0.84rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            <RiArrowUpLine size={13} />{plan.avgReturn}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* Recent Activity */}
                <div className="glass-card" style={{ padding: '1.5rem' }}>
                    <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '0.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                        <RiFileListLine size={18} color="#7b95f6" /> Recent Activity
                    </h3>
                    <div>
                        {loading && <div style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>Loading activity...</div>}
                        {!loading && recent.map((a, i) => <ActivityItem key={a.id || i} {...a} />)}
                    </div>
                </div>
            </div>
        </div>
    )
}
