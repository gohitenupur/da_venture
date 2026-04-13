import React, { useState } from 'react'
import { useToast } from '../hooks/useToast'

// Secure form using backend JWT Auth
export default function AdminLogin({ onLogin }) {
    const [creds, setCreds] = useState({ email: '', password: '' })
    const [loading, setLoading] = useState(false)
    const { toast, showToast } = useToast()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        try {
            const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000'
            const response = await fetch(`${apiUrl}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(creds)
            })
            
            const data = await response.json()
            
            if (response.ok && data.success) {
                localStorage.setItem('da_admin_token', data.token)
                onLogin()
            } else {
                showToast(data.message || 'Invalid email or password.', 'error')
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
                    <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800, color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', margin: '0 auto 0.75rem' }}>D</div>
                    <h1 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.4rem', margin: 0 }}>DA Ventures</h1>
                    <p style={{ color: 'var(--subtle-text)', fontSize: '0.8rem', marginTop: '0.25rem' }}>Admin Control Panel</p>
                </div>

                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.4rem' }}>Email</label>
                <input id="admin-email" className="input-field" type="email" placeholder="admin@daventures.in" required
                    value={creds.email} onChange={e => setCreds({ ...creds, email: e.target.value })}
                    style={{ marginBottom: '1rem' }} />

                <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.4rem' }}>Password</label>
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
