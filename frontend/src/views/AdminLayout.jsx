import React, { useState } from 'react'
import { useTheme } from '../hooks/useTheme'
import {
    RiDashboardLine,
    RiMailLine,
    RiGroupLine,
    RiBarChartLine,
    RiTimeLine,
    RiSettings3Line,
    RiArrowLeftSLine,
    RiArrowRightSLine,
    RiLogoutBoxLine,
    RiBuilding2Line,
    RiSunLine,
    RiMoonLine
} from 'react-icons/ri'

const navItems = [
    { id: 'dashboard', label: 'Dashboard', Icon: RiDashboardLine },
    { id: 'enquiries', label: 'Enquiries', Icon: RiMailLine },
    { id: 'investors', label: 'Investors', Icon: RiGroupLine },
    { id: 'plans', label: 'Plan Metrics', Icon: RiBarChartLine },
    { id: 'activity', label: 'Activity Log', Icon: RiTimeLine },
    { id: 'settings', label: 'Settings', Icon: RiSettings3Line },
]

export default function AdminLayout({ children, activePage, setActivePage, onLogout }) {
    const [collapsed, setCollapsed] = useState(false)
    const { theme, toggleTheme } = useTheme()

    return (
        <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg-main)' }}>

            {/* ── Sidebar ── */}
            <aside style={{
                width: collapsed ? 72 : 240,
                flexShrink: 0,
                background: 'var(--sidebar-bg)',
                borderRight: '1px solid var(--border-color)',
                display: 'flex', flexDirection: 'column',
                transition: 'width 0.25s ease, background 0.3s ease, border-color 0.3s ease', overflow: 'hidden',
                position: 'sticky', top: 0, height: '100vh',
            }}>

                {/* Brand */}
                <div style={{ padding: collapsed ? '1.25rem 0' : '1.5rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.6rem', borderBottom: '1px solid var(--border-color)', justifyContent: collapsed ? 'center' : 'flex-start', transition: 'border-color 0.3s ease' }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                        <RiBuilding2Line size={18} color="var(--text-heading)" />
                    </div>
                    {!collapsed && <span style={{ color: 'var(--text-heading)', fontWeight: 700, fontFamily: 'Outfit,sans-serif', fontSize: '1rem', whiteSpace: 'nowrap' }}>DA Ventures</span>}
                </div>

                {/* Nav items */}
                <nav style={{ flex: 1, padding: '1rem 0', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                    {navItems.map(({ id, label, Icon }) => {
                        const active = activePage === id
                        return (
                            <button key={id} onClick={() => setActivePage(id)} style={{
                                display: 'flex', alignItems: 'center', gap: '0.75rem',
                                padding: collapsed ? '0.75rem 0' : '0.75rem 1.25rem',
                                justifyContent: collapsed ? 'center' : 'flex-start',
                                background: active ? 'rgba(90,110,240,0.15)' : 'transparent',
                                borderLeft: active ? '3px solid #5a6ef0' : '3px solid transparent',
                                color: active ? '#7b95f6' : 'var(--subtle-text)',
                                border: 'none', cursor: 'pointer',
                                fontWeight: active ? 600 : 400,
                                fontSize: '0.875rem', width: '100%', textAlign: 'left',
                                transition: 'all 0.15s ease',
                            }}>
                                <Icon size={18} style={{ flexShrink: 0 }} />
                                {!collapsed && <span style={{ whiteSpace: 'nowrap' }}>{label}</span>}
                            </button>
                        )
                    })}
                </nav>

                {/* Bottom actions */}
                <div style={{ padding: collapsed ? '1rem 0' : '1rem 1.25rem', borderTop: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: collapsed ? 'center' : 'stretch', transition: 'border-color 0.3s ease' }}>
                    <button onClick={() => setCollapsed(!collapsed)} style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', borderRadius: 8, color: 'var(--text-muted)', padding: '0.5rem 0.75rem', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', transition: 'all 0.3s ease' }}>
                        {collapsed ? <RiArrowRightSLine size={16} /> : <><RiArrowLeftSLine size={16} /><span>Collapse</span></>}
                    </button>
                    <button onClick={onLogout} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, color: '#ef4444', padding: '0.5rem 0.75rem', cursor: 'pointer', fontSize: '0.75rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}>
                        <RiLogoutBoxLine size={16} />
                        {!collapsed && <span>Logout</span>}
                    </button>
                </div>
            </aside>

            {/* ── Main Content ── */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'auto' }}>
                {/* Topbar */}
                <header style={{ background: 'var(--admin-header-bg)', backdropFilter: 'blur(12px)', borderBottom: '1px solid var(--border-color)', padding: '0 1.5rem', height: 64, display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10, transition: 'background-color 0.3s ease, border-color 0.3s ease' }}>
                    <h2 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.1rem', margin: 0, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                        {(() => { const item = navItems.find(n => n.id === activePage); return item ? <><item.Icon size={18} />{item.label}</> : null })()}
                    </h2>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <button onClick={toggleTheme} style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', color: 'var(--text-heading)', borderRadius: 10, width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease' }} aria-label="Toggle Theme">
                            {theme === 'light' ? <RiMoonLine size={16} /> : <RiSunLine size={16} />}
                        </button>
                        <span style={{ background: 'rgba(90,110,240,0.15)', border: '1px solid rgba(90,110,240,0.3)', color: '#7b95f6', borderRadius: 100, padding: '0.25rem 0.875rem', fontSize: '0.72rem', fontWeight: 600 }}>ADMIN</span>
                        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-heading)', fontWeight: 700, fontSize: '0.875rem' }}>A</div>
                    </div>
                </header>

                {/* Page content */}
                <main style={{ flex: 1, padding: '2rem 1.5rem' }}>
                    {children}
                </main>
            </div>
        </div>
    )
}
