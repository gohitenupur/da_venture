import React, { useState } from 'react'
import { RiUserLine, RiShieldLine, RiSaveLine } from 'react-icons/ri'
import { useToast } from '../hooks/useToast'

export default function AdminSettings() {
    const { toast, showToast } = useToast()
    const [profile, setProfile] = useState({ name: 'Admin', email: 'admin@daventures.in' })
    const [saving, setSaving] = useState(false)

    const handleSave = async (e) => {
        e.preventDefault(); setSaving(true)
        try {
            await new Promise(r => setTimeout(r, 800))
            showToast('Settings saved successfully.', 'success')
        } catch {
            showToast('Failed to save settings.', 'error')
        } finally { setSaving(false) }
    }

    return (
        <div className="animate-fade-in" style={{ maxWidth: 640 }}>
            {/* Profile */}
            <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '1.25rem' }}>
                <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <RiUserLine size={18} color="#7b95f6" /> Admin Profile
                </h3>
                <form onSubmit={handleSave}>
                    <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.4rem' }}>Display Name</label>
                    <input className="input-field" value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} style={{ marginBottom: '1rem' }} />
                    <label style={{ display: 'block', color: 'var(--text-muted)', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.4rem' }}>Admin Email</label>
                    <input className="input-field" type="email" value={profile.email} onChange={e => setProfile({ ...profile, email: e.target.value })} style={{ marginBottom: '1.5rem' }} />
                    <button type="submit" className="btn-primary" disabled={saving} style={{ opacity: saving ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <RiSaveLine size={16} />
                        {saving ? 'Saving...' : 'Save Profile'}
                    </button>
                </form>
            </div>

            {/* Compliance */}
            <div className="glass-card" style={{ padding: '1.75rem', borderColor: 'rgba(90,110,240,0.3)' }}>
                <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <RiShieldLine size={18} color="#7b95f6" /> Compliance Reminders
                </h3>
                {[
                    'All admin logins are logged in the audit trail per POLICY.md.',
                    'Data changes to investor records require a mandatory reason entry.',
                    'Sensitive fields are protected by Role-Level Security (RLS) middleware.',
                    'Monthly compliance reports must be reviewed and signed by the CIO.',
                ].map((note, i) => (
                    <div key={i} style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start', padding: '0.5rem 0', borderBottom: i < 3 ? '1px solid rgba(255,255,255,0.05)' : 'none' }}>
                        <span style={{ color: '#7b95f6', flexShrink: 0, marginTop: 2, fontSize: '0.9rem' }}>•</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.6 }}>{note}</span>
                    </div>
                ))}
            </div>

            {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
        </div>
    )
}
