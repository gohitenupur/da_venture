import React from 'react'
import {
    RiMailLine, RiShieldCheckLine, RiBarChartLine,
    RiFileListLine, RiTimeLine
} from 'react-icons/ri'
import { recentActivity } from '../utils/adminMockData'

const typeIcons = { enquiry: RiMailLine, kyc: RiShieldCheckLine, plan: RiBarChartLine, report: RiFileListLine }
const typeColors = { enquiry: '#5a6ef0', kyc: '#10b981', plan: '#d4a017', report: '#7c3aed' }
const typeLabels = { enquiry: 'Enquiry', kyc: 'KYC', plan: 'Plan', report: 'Report' }

export default function AdminActivityLog() {
    return (
        <div className="animate-fade-in">
            <div className="glass-card" style={{ padding: '1.75rem' }}>
                <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <RiTimeLine size={18} color="#7b95f6" /> Audit Trail
                </h3>
                <p style={{ color: 'var(--subtle-text)', fontSize: '0.78rem', marginBottom: '1.5rem' }}>
                    All admin and system actions are logged below. Per POLICY.md, audit trails are maintained for all sensitive changes.
                </p>
                <div>
                    {recentActivity.map((a, i) => {
                        const Icon = typeIcons[a.type] || RiFileListLine
                        const color = typeColors[a.type] || 'var(--text-muted)'
                        const label = typeLabels[a.type] || a.type
                        return (
                            <div key={a.id} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.875rem', padding: '1rem 0', borderBottom: i < recentActivity.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                                <div style={{ width: 36, height: 36, borderRadius: 10, background: `${color}20`, border: `1px solid ${color}40`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                                    <Icon size={17} color={color} />
                                </div>
                                <div style={{ flex: 1 }}>
                                    <p style={{ color: '#e5e7eb', fontSize: '0.875rem', margin: 0, fontWeight: 500 }}>{a.action}</p>
                                    <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.3rem', alignItems: 'center' }}>
                                        <span style={{ color: 'var(--subtle-text)', fontSize: '0.72rem' }}>{a.time}</span>
                                        <span style={{ background: `${color}20`, color, fontSize: '0.65rem', fontWeight: 700, padding: '0.1rem 0.5rem', borderRadius: 100, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
