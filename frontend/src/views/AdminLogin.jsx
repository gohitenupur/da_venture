import React, { useState } from 'react'
import { useToast } from '../hooks/useToast'

/* hardcoded admin credentials (mock – in prod use JWT from backend) */
const ADMIN_EMAIL = 'admin@daventures.in'
const ADMIN_PASS = 'Admin@2026'

export default function AdminLogin({ onLogin }) {
    const [creds, setCreds] = useState({ email: '', password: '' })
    const [loading, setLoading] = useState(false)
    const { toast, showToast } = useToast()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            await new Promise(r => setTimeout(r, 800))   // mock async auth call
            if (creds.email === ADMIN_EMAIL && creds.password === ADMIN_PASS) {
                // Generate a real JWT token instead of a mock one
                // This payload { id: 'mock-admin', role: 'admin' } is signed with 'thisisthesecretkeyformockrlstoken' 
                // matching the backend configuration
                const mockSignedToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6Im1vY2stYWRtaW4iLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3NzI3ODk1OTYsImV4cCI6MjA4ODM2NTU5Nn0.KE9leTBscSqKA_87178IG6dAQ-DfJKrSPnsBQ1GQIt0' // Mock JWT

                localStorage.setItem('da_admin_token', mockSignedToken)
                onLogin()
            } else {
                showToast('Invalid email or password.', 'error')
            }
        } catch (err) {
            showToast('Login failed. Please try again.', 'error')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div style={{
            minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
            background: 'linear-gradient(135deg,#0a0b14 0%,#181929 60%,#1a1c3a 100%)',
            padding: '1.5rem',
        }}>
            {/* Glow */}
            <div style={{ position: 'fixed', top: '20%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(90,110,240,0.15) 0%,transparent 70%)', pointerEvents: 'none' }} />

            <form onSubmit={handleSubmit} className="glass-card animate-fade-in" style={{ width: '100%', maxWidth: 420, padding: '2.5rem' }}>
                {/* Logo */}
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: '#fff', fontFamily: 'Outfit,sans-serif', margin: '0 auto 0.75rem' }}>D</div>
                    <h1 style={{ color: '#fff', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.4rem', margin: 0 }}>DA Ventures</h1>
                    <p style={{ color: '#6b7280', fontSize: '0.8rem', marginTop: '0.25rem' }}>Admin Control Panel</p>
                </div>

                <label style={{ display: 'block', color: '#9ca3af', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.4rem' }}>Email</label>
                <input id="admin-email" className="input-field" type="email" placeholder="admin@daventures.in" required
                    value={creds.email} onChange={e => setCreds({ ...creds, email: e.target.value })}
                    style={{ marginBottom: '1rem' }} />

                <label style={{ display: 'block', color: '#9ca3af', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.4rem' }}>Password</label>
                <input id="admin-password" className="input-field" type="password" placeholder="••••••••" required
                    value={creds.password} onChange={e => setCreds({ ...creds, password: e.target.value })}
                    style={{ marginBottom: '1.5rem' }} />

                <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1 }} disabled={loading}>
                    {loading ? 'Authenticating...' : 'Login →'}
                </button>

                <p style={{ textAlign: 'center', color: '#4b5563', fontSize: '0.7rem', marginTop: '1.25rem' }}>
                    Restricted access. All activity is logged and audited.
                </p>
            </form>

            {/* Toast */}
            {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
        </div>
    )
}
