import React, { useState, useEffect } from 'react'
import { RiSearchLine, RiFilterLine, RiMailLine, RiErrorWarningLine, RiDeleteBinLine } from 'react-icons/ri'
import { useToast } from '../hooks/useToast'

const statusMap = {
    new: { bg: 'rgba(90,110,240,0.15)', color: '#7b95f6', label: 'New' },
    contacted: { bg: 'rgba(212,160,23,0.15)', color: '#f0c843', label: 'Contacted' },
    converted: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', label: 'Converted' },
}

export default function AdminEnquiries() {
    const [enquiries, setEnquiries] = useState([])
    const [filter, setFilter] = useState('all')
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const { toast, showToast } = useToast()

    useEffect(() => {
        fetchEnquiries()
    }, [])

    const fetchEnquiries = async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('da_admin_token')
            // Using correct API URL. Defaulting to localhost:5000 if not set.
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/enquiries` : 'http://localhost:5000/api/enquiries'
            const res = await fetch(url, {
                headers: { 'Authorization': `Bearer ${token}` }
            })
            if (res.status === 401) {
                localStorage.removeItem('da_admin_token')
                window.location.reload()
                return
            }
            const data = await res.json()
            if (data.success) {
                // Ensure date formatting handles standard ISO strings
                const formatted = data.data.map(e => ({
                    ...e,
                    id: e._id,
                    name: e.name,
                    email: e.email,
                    phone: e.phone || 'N/A',
                    plan: e.plan || 'General',
                    amount: e.amount || 'Not specified',
                    status: e.status || 'new',
                    date: new Date(e.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
                }))
                setEnquiries(formatted)
            } else {
                setError(data.message || 'Failed to fetch enquiries')
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const handleStatusChange = async (id, newStatus) => {
        try {
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/enquiries/${id}/status` : `http://localhost:5000/api/enquiries/${id}/status`
            const res = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ status: newStatus })
            })
            if (res.status === 401) {
                localStorage.removeItem('da_admin_token')
                window.location.reload()
                return
            }
            const data = await res.json()
            if (data.success) {
                setEnquiries(prev => prev.map(e => e.id === id ? { ...e, status: newStatus } : e))
                showToast('Status updated successfully', 'success')
            } else {
                showToast(data.message || 'Failed to update status', 'error')
            }
        } catch (err) {
            showToast('Error updating status', 'error')
        }
    }

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this enquiry?')) return;
        try {
            const token = localStorage.getItem('da_admin_token');
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/enquiries/${id}` : `http://localhost:5000/api/enquiries/${id}`;
            const res = await fetch(url, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });
            if (res.status === 401) {
                localStorage.removeItem('da_admin_token');
                window.location.reload();
                return;
            }
            const data = await res.json();
            if (data.success) {
                setEnquiries(prev => prev.filter(e => e.id !== id));
                showToast('Enquiry deleted successfully', 'success');
            } else {
                showToast(data.message || 'Failed to delete enquiry', 'error');
            }
        } catch (err) {
            showToast('Error deleting enquiry', 'error');
        }
    }

    const filtered = enquiries.filter(e => {
        const matchStatus = filter === 'all' || e.status === filter
        const matchSearch = e.name.toLowerCase().includes(search.toLowerCase()) || e.email.toLowerCase().includes(search.toLowerCase())
        return matchStatus && matchSearch
    })

    return (
        <div className="animate-fade-in">
            {/* Toolbar */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ position: 'relative', maxWidth: 280, flex: 1 }}>
                    <RiSearchLine size={16} color="var(--subtle-text)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <input className="input-field" placeholder="Search by name or email..." value={search}
                        onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.25rem' }} />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {['all', 'new', 'contacted', 'converted'].map(f => (
                        <button key={f} onClick={() => setFilter(f)} style={{
                            padding: '0.45rem 1rem', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)',
                            background: filter === f ? 'rgba(90,110,240,0.2)' : 'rgba(255,255,255,0.04)',
                            color: filter === f ? '#7b95f6' : 'var(--text-muted)',
                            fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize',
                        }}>{f === 'all' ? 'All' : f}</button>
                    ))}
                </div>
                <span style={{ color: 'var(--subtle-text)', fontSize: '0.78rem', marginLeft: 'auto' }}>{filtered.length} results</span>
            </div>

            {/* Table */}
            <div className="glass-card" style={{ overflowX: 'auto', minHeight: 400 }}>
                {loading ? (
                    <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'Outfit,sans-serif' }}>
                        Loading enquiries...
                    </div>
                ) : error ? (
                    <div style={{ padding: '4rem', textAlign: 'center', color: '#f87171', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                        <RiErrorWarningLine size={40} />
                        <div>{error}</div>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                                {['#', 'Name', 'Email', 'Phone', 'Plan', 'Amount', 'Status', 'Date', 'Actions'].map(h => (
                                    <th key={h} style={{ color: 'var(--subtle-text)', fontSize: '0.72rem', fontWeight: 600, textAlign: 'left', padding: '1rem 1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((row, i) => {
                                const s = statusMap[row.status]
                                return (
                                    <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.15s', cursor: 'pointer' }}
                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                        <td style={{ color: '#4b5563', fontSize: '0.78rem', padding: '0.9rem 1.25rem' }}>{i + 1}</td>
                                        <td style={{ color: 'var(--text-heading)', fontWeight: 600, fontSize: '0.875rem', padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>{row.name}</td>
                                        <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem', padding: '0.9rem 1.25rem' }}>
                                            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}><RiMailLine size={13} style={{ flexShrink: 0 }} />{row.email}</span>
                                        </td>
                                        <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem', padding: '0.9rem 1.25rem' }}>{row.phone}</td>
                                        <td style={{ color: '#d1d5db', fontSize: '0.82rem', padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>{row.plan}</td>
                                        <td style={{ color: '#f0c843', fontWeight: 700, fontSize: '0.84rem', padding: '0.9rem 1.25rem' }}>{row.amount}</td>
                                        <td style={{ padding: '0.9rem 1.25rem' }}>
                                            <select
                                                value={row.status}
                                                onChange={(e) => handleStatusChange(row.id, e.target.value)}
                                                style={{
                                                    background: s.bg,
                                                    color: s.color,
                                                    border: `1px solid ${s.color}40`,
                                                    borderRadius: 100,
                                                    padding: '0.2rem 1.5rem 0.2rem 0.75rem',
                                                    fontSize: '0.72rem',
                                                    fontWeight: 700,
                                                    appearance: 'none',
                                                    outline: 'none',
                                                    cursor: 'pointer',
                                                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='${s.color.replace('#', '%23')}'%3E%3Cpath d='M12 16L6 10H18L12 16Z'/%3E%3C/svg%3E")`,
                                                    backgroundRepeat: 'no-repeat',
                                                    backgroundPosition: 'right 0.35rem center',
                                                    backgroundSize: '12px'
                                                }}
                                            >
                                                <option value="new" style={{ background: '#181929', color: 'var(--text-heading)', padding: '0.5rem' }}>&#x2022; New</option>
                                                <option value="contacted" style={{ background: '#181929', color: 'var(--text-heading)', padding: '0.5rem' }}>&#x2022; Contacted</option>
                                                <option value="converted" style={{ background: '#181929', color: 'var(--text-heading)', padding: '0.5rem' }}>&#x2022; Converted</option>
                                            </select>
                                        </td>
                                        <td style={{ color: 'var(--subtle-text)', fontSize: '0.78rem', padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>{row.date}</td>
                                        <td style={{ padding: '0.9rem 1.25rem', textAlign: 'center' }}>
                                            <button onClick={(e) => { e.stopPropagation(); handleDelete(row.id); }} style={{ background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.2)', borderRadius: 8, padding: '0.4rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(239,68,68,0.2)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(239,68,68,0.1)'} title="Delete Enquiry">
                                                <RiDeleteBinLine size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                            {filtered.length === 0 && (
                                <tr><td colSpan={9} style={{ textAlign: 'center', color: '#4b5563', padding: '3rem', fontSize: '0.875rem' }}>No enquiries match your filter.</td></tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>
            {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
        </div>
    )
}
