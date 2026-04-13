import React, { useState, useEffect } from 'react'
import { RiSearchLine, RiFilterLine, RiMailLine, RiErrorWarningLine, RiEyeLine, RiCloseLine, RiAddLine, RiBriefcaseLine, RiPhoneLine } from 'react-icons/ri'
import { useToast } from '../hooks/useToast'

const kycStatusMap = {
    Pending: { bg: 'rgba(212,160,23,0.15)', color: '#f0c843', label: 'Pending' },
    Submitted: { bg: 'rgba(90,110,240,0.15)', color: '#7b95f6', label: 'Submitted' },
    Verified: { bg: 'rgba(16,185,129,0.15)', color: '#10b981', label: 'Verified' },
    Rejected: { bg: 'rgba(239,68,68,0.15)', color: '#ef4444', label: 'Rejected' },
}

export default function AdminInvestors() {
    const [investors, setInvestors] = useState([])
    const [filter, setFilter] = useState('All')
    const [search, setSearch] = useState('')
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedInvestor, setSelectedInvestor] = useState(null)
    const [investorDetails, setInvestorDetails] = useState(null)
    const [loadingDetails, setLoadingDetails] = useState(false)
    const { toast, showToast } = useToast()

    // Additional state for editing and fetching plans
    const [plans, setPlans] = useState([])
    const [editingProfile, setEditingProfile] = useState(false)
    const [editForm, setEditForm] = useState({ kycStatus: '', riskProfile: '' })
    const [newNote, setNewNote] = useState('')
    const [showAddPortfolio, setShowAddPortfolio] = useState(false)
    const [portfolioForm, setPortfolioForm] = useState({ planId: '', investedAmount: '' })

    // State for creating new investor
    const [showAddInvestor, setShowAddInvestor] = useState(false)
    const [addInvestorForm, setAddInvestorForm] = useState({
        name: '', email: '', phone: '', kycStatus: 'Pending', riskProfile: 'Not Assessed', panNumber: ''
    })

    const [actionLoading, setActionLoading] = useState(false)

    useEffect(() => {
        fetchInvestors()
        fetchPlans()
    }, [])

    const fetchPlans = async () => {
        try {
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/plans` : 'http://localhost:5000/api/plans'
            const res = await fetch(url)
            const data = await res.json()
            if (data.success) {
                setPlans(data.data)
            }
        } catch (err) {
            console.error('Failed to fetch plans', err)
        }
    }

    const fetchInvestors = async () => {
        try {
            setLoading(true)
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/investors` : 'http://localhost:5000/api/investors'
            const res = await fetch(url, { headers: { 'Authorization': `Bearer ${token}` } })

            if (res.status === 401) {
                localStorage.removeItem('da_admin_token')
                window.location.reload()
                return
            }

            const data = await res.json()
            if (data.success) {
                setInvestors(data.data.map(i => ({
                    ...i,
                    id: i._id,
                    phone: i.phone || 'N/A',
                    kycStatus: i.kycStatus || 'Pending',
                    riskProfile: i.riskProfile || 'Not Assessed',
                    totalAUM: i.totalAUM || 0,
                    date: new Date(i.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' })
                })))
            } else {
                setError(data.message || 'Failed to fetch investors')
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    const fetchInvestorDetails = async (id) => {
        try {
            setSelectedInvestor(id)
            setLoadingDetails(true)
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/investors/${id}` : `http://localhost:5000/api/investors/${id}`
            const res = await fetch(url, { headers: { 'Authorization': `Bearer ${token}` } })
            const data = await res.json()
            if (data.success) {
                setInvestorDetails(data.data)
                setEditForm({
                    kycStatus: data.data.investor.kycStatus || 'Pending',
                    riskProfile: data.data.investor.riskProfile || 'Not Assessed'
                })
            } else {
                showToast(data.message || 'Failed to fetch details', 'error')
            }
        } catch (err) {
            showToast('Error fetching details', 'error')
        } finally {
            setLoadingDetails(false)
        }
    }

    const handleUpdateProfile = async () => {
        if (!investorDetails) return
        try {
            setActionLoading(true)
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/investors/${selectedInvestor}` : `http://localhost:5000/api/investors/${selectedInvestor}`
            const res = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(editForm)
            })
            const data = await res.json()
            if (data.success) {
                showToast('Profile updated successfully', 'success')
                setEditingProfile(false)
                fetchInvestorDetails(selectedInvestor)
                fetchInvestors() // Refresh main list to update statuses in the table
            } else {
                showToast(data.message || 'Failed to update profile', 'error')
            }
        } catch (err) {
            showToast('Error updating profile', 'error')
        } finally {
            setActionLoading(false)
        }
    }

    const handleAddNote = async () => {
        if (!newNote.trim() || !investorDetails) return
        try {
            setActionLoading(true)
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/investors/${selectedInvestor}` : `http://localhost:5000/api/investors/${selectedInvestor}`
            const res = await fetch(url, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ note: newNote })
            })
            const data = await res.json()
            if (data.success) {
                showToast('Note added successfully', 'success')
                setNewNote('')
                fetchInvestorDetails(selectedInvestor)
            } else {
                showToast(data.message || 'Failed to add note', 'error')
            }
        } catch (err) {
            showToast('Error adding note', 'error')
        } finally {
            setActionLoading(false)
        }
    }

    const handleCreateInvestor = async (e) => {
        e.preventDefault()
        try {
            setActionLoading(true)
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/investors` : 'http://localhost:5000/api/investors'
            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(addInvestorForm)
            })
            const data = await res.json()
            if (data.success) {
                showToast('Investor created successfully', 'success')
                setShowAddInvestor(false)
                setAddInvestorForm({ name: '', email: '', phone: '', kycStatus: 'Pending', riskProfile: 'Not Assessed', panNumber: '' })
                fetchInvestors()
            } else {
                showToast(data.message || 'Failed to create investor', 'error')
            }
        } catch (err) {
            showToast('Error creating investor', 'error')
        } finally {
            setActionLoading(false)
        }
    }

    const handleAddPortfolio = async (e) => {
        e.preventDefault()
        if (!portfolioForm.planId || !portfolioForm.investedAmount || !investorDetails) return
        try {
            setActionLoading(true)
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/investors/${selectedInvestor}/portfolio` : `http://localhost:5000/api/investors/${selectedInvestor}/portfolio`
            const res = await fetch(url, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(portfolioForm)
            })
            const data = await res.json()
            if (data.success) {
                showToast('Portfolio added successfully', 'success')
                setShowAddPortfolio(false)
                setPortfolioForm({ planId: '', investedAmount: '' })
                fetchInvestorDetails(selectedInvestor)
                fetchInvestors() // Refresh main list to update AUM
            } else {
                showToast(data.message || 'Failed to add portfolio', 'error')
            }
        } catch (err) {
            showToast('Error adding portfolio', 'error')
        } finally {
            setActionLoading(false)
        }
    }

    const formatCurrency = (amount) => {
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
    }

    const filtered = investors.filter(i => {
        const matchStatus = filter === 'All' || i.kycStatus === filter
        const matchSearch = i.name.toLowerCase().includes(search.toLowerCase()) || i.email.toLowerCase().includes(search.toLowerCase()) || (i.panNumber && i.panNumber.toLowerCase().includes(search.toLowerCase()))
        return matchStatus && matchSearch
    })

    return (
        <div className="animate-fade-in" style={{ position: 'relative' }}>
            {/* Toolbar */}
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '1.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
                <div style={{ position: 'relative', maxWidth: 280, flex: 1 }}>
                    <RiSearchLine size={16} color="var(--subtle-text)" style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                    <input className="input-field" placeholder="Search by name, email or PAN..." value={search}
                        onChange={e => setSearch(e.target.value)} style={{ paddingLeft: '2.25rem' }} />
                </div>
                <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                    {['All', 'Pending', 'Submitted', 'Verified', 'Rejected'].map(f => (
                        <button key={f} onClick={() => setFilter(f)} style={{
                            padding: '0.45rem 1rem', borderRadius: 100, border: '1px solid rgba(255,255,255,0.1)',
                            background: filter === f ? 'rgba(90,110,240,0.2)' : 'rgba(255,255,255,0.04)',
                            color: filter === f ? '#7b95f6' : 'var(--text-muted)',
                            fontSize: '0.78rem', fontWeight: 600, cursor: 'pointer', textTransform: 'capitalize',
                        }}>{f}</button>
                    ))}
                </div>

                <button
                    onClick={() => setShowAddInvestor(true)}
                    style={{ marginLeft: 'auto', background: 'linear-gradient(135deg,#5a6ef0,#7b95f6)', color: 'var(--text-heading)', border: 'none', padding: '0.5rem 1rem', borderRadius: 8, fontSize: '0.8rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                    <RiAddLine size={16} /> Add New Investor
                </button>

                <span style={{ color: 'var(--subtle-text)', fontSize: '0.78rem' }}>{filtered.length} investors</span>
            </div>

            {/* Table */}
            <div className="glass-card" style={{ overflowX: 'auto', minHeight: 400 }}>
                {loading ? (
                    <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'Outfit,sans-serif' }}>Loading investors...</div>
                ) : error ? (
                    <div style={{ padding: '4rem', textAlign: 'center', color: '#f87171', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                        <RiErrorWarningLine size={40} />
                        <div>{error}</div>
                    </div>
                ) : (
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                                {['Name', 'Email/Phone', 'KYC Status', 'Risk Profile', 'Total AUM', 'Joined', 'Actions'].map(h => (
                                    <th key={h} style={{ color: 'var(--subtle-text)', fontSize: '0.72rem', fontWeight: 600, textAlign: 'left', padding: '1rem 1.25rem', textTransform: 'uppercase', letterSpacing: '0.05em', whiteSpace: 'nowrap' }}>{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {filtered.map((row) => {
                                const s = kycStatusMap[row.kycStatus] || kycStatusMap.Pending
                                return (
                                    <tr key={row.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', transition: 'background 0.15s', cursor: 'pointer' }}
                                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.03)'}
                                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                        onClick={() => fetchInvestorDetails(row.id)}>
                                        <td style={{ color: 'var(--text-heading)', fontWeight: 600, fontSize: '0.875rem', padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                                <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                                                    {row.name.charAt(0).toUpperCase()}
                                                </div>
                                                <div>
                                                    {row.name}
                                                    {row.panNumber && <div style={{ fontSize: '0.65rem', color: 'var(--subtle-text)', marginTop: 2 }}>PAN: {row.panNumber}</div>}
                                                </div>
                                            </div>
                                        </td>
                                        <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem', padding: '0.9rem 1.25rem' }}>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', marginBottom: 2 }}><RiMailLine size={13} style={{ flexShrink: 0 }} />{row.email}</div>
                                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', color: 'var(--subtle-text)' }}><RiPhoneLine size={13} style={{ flexShrink: 0 }} />{row.phone}</div>
                                        </td>
                                        <td style={{ padding: '0.9rem 1.25rem' }}>
                                            <span style={{ background: s.bg, color: s.color, border: `1px solid ${s.color}40`, borderRadius: 100, padding: '0.2rem 0.75rem', fontSize: '0.72rem', fontWeight: 700, whiteSpace: 'nowrap' }}>
                                                {s.label}
                                            </span>
                                        </td>
                                        <td style={{ color: '#d1d5db', fontSize: '0.82rem', padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>{row.riskProfile}</td>
                                        <td style={{ color: '#10b981', fontWeight: 700, fontSize: '0.84rem', padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>{formatCurrency(row.totalAUM)}</td>
                                        <td style={{ color: 'var(--subtle-text)', fontSize: '0.78rem', padding: '0.9rem 1.25rem', whiteSpace: 'nowrap' }}>{row.date}</td>
                                        <td style={{ padding: '0.9rem 1.25rem', textAlign: 'center' }}>
                                            <button onClick={(e) => { e.stopPropagation(); fetchInvestorDetails(row.id); }} style={{ background: 'rgba(90,110,240,0.1)', color: '#7b95f6', border: '1px solid rgba(90,110,240,0.2)', borderRadius: 8, padding: '0.4rem', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s' }} onMouseEnter={e => e.currentTarget.style.background = 'rgba(90,110,240,0.2)'} onMouseLeave={e => e.currentTarget.style.background = 'rgba(90,110,240,0.1)'} title="View Details">
                                                <RiEyeLine size={14} />
                                            </button>
                                        </td>
                                    </tr>
                                )
                            })}
                            {filtered.length === 0 && (
                                <tr><td colSpan={7} style={{ textAlign: 'center', color: '#4b5563', padding: '3rem', fontSize: '0.875rem' }}>No investors match your filter.</td></tr>
                            )}
                        </tbody>
                    </table>
                )}
            </div>

            {/* Modal for Details */}
            {selectedInvestor && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }} onClick={() => setSelectedInvestor(null)}>
                    <div style={{ width: '100%', maxWidth: 800, maxHeight: '90vh', overflowY: 'auto', position: 'relative' }} className="glass-card animate-fade-in" onClick={e => e.stopPropagation()}>
                        <button onClick={() => setSelectedInvestor(null)} style={{ position: 'absolute', top: '1.25rem', right: '1.25rem', background: 'var(--border-color)', border: 'none', color: 'var(--text-heading)', width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}>
                            <RiCloseLine size={20} />
                        </button>

                        {loadingDetails ? (
                            <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>Loading details...</div>
                        ) : investorDetails ? (
                            <div>
                                <div style={{ padding: '2rem', borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(90,110,240,0.03)' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 700, color: 'var(--text-heading)' }}>
                                            {investorDetails.investor.name.charAt(0).toUpperCase()}
                                        </div>
                                        <div>
                                            <h2 style={{ fontSize: '1.75rem', color: 'var(--text-heading)', margin: '0 0 0.5rem', fontFamily: 'Outfit,sans-serif' }}>{investorDetails.investor.name}</h2>
                                            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                                                <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><RiMailLine size={15} />{investorDetails.investor.email}</span>
                                                {investorDetails.investor.phone && <span style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}><RiPhoneLine size={15} />{investorDetails.investor.phone}</span>}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: 'minmax(250px, 1fr) 2fr', gap: '2rem' }}>
                                    {/* Sidebar Info */}
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                            <h3 style={{ color: 'var(--text-heading)', fontSize: '1rem', fontFamily: 'Outfit,sans-serif', margin: 0 }}>Profile Details</h3>
                                            {!editingProfile ? (
                                                <button onClick={() => setEditingProfile(true)} style={{ background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: 'var(--text-heading)', padding: '0.2rem 0.75rem', borderRadius: 6, fontSize: '0.75rem', cursor: 'pointer' }}>Edit</button>
                                            ) : (
                                                <div style={{ display: 'flex', gap: '0.5rem' }}>
                                                    <button onClick={() => setEditingProfile(false)} style={{ background: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '0.75rem', cursor: 'pointer' }}>Cancel</button>
                                                    <button onClick={handleUpdateProfile} disabled={actionLoading} style={{ background: '#5a6ef0', border: 'none', color: 'var(--text-heading)', padding: '0.2rem 0.75rem', borderRadius: 6, fontSize: '0.75rem', cursor: actionLoading ? 'default' : 'pointer', opacity: actionLoading ? 0.7 : 1 }}>Save</button>
                                                </div>
                                            )}
                                        </div>
                                        <div style={{ background: 'var(--stat-bg)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--subtle-text)', marginBottom: 4 }}>KYC Status</div>
                                                {editingProfile ? (
                                                    <select className="input-field" style={{ padding: '0.4rem', fontSize: '0.85rem' }} value={editForm.kycStatus} onChange={e => setEditForm({ ...editForm, kycStatus: e.target.value })}>
                                                        <option value="Pending" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Pending</option>
                                                        <option value="Submitted" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Submitted</option>
                                                        <option value="Verified" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Verified</option>
                                                        <option value="Rejected" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Rejected</option>
                                                    </select>
                                                ) : (
                                                    <div style={{ color: 'var(--text-heading)', fontSize: '0.85rem', fontWeight: 600 }}>{investorDetails.investor.kycStatus}</div>
                                                )}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--subtle-text)', marginBottom: 4 }}>Risk Profile</div>
                                                {editingProfile ? (
                                                    <select className="input-field" style={{ padding: '0.4rem', fontSize: '0.85rem' }} value={editForm.riskProfile} onChange={e => setEditForm({ ...editForm, riskProfile: e.target.value })}>
                                                        <option value="Not Assessed" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Not Assessed</option>
                                                        <option value="Low" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Low</option>
                                                        <option value="Moderate" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Moderate</option>
                                                        <option value="High" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>High</option>
                                                        <option value="Very High" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Very High</option>
                                                    </select>
                                                ) : (
                                                    <div style={{ color: 'var(--text-heading)', fontSize: '0.85rem', fontWeight: 600 }}>{investorDetails.investor.riskProfile}</div>
                                                )}
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--subtle-text)', marginBottom: 4 }}>PAN Number</div>
                                                <div style={{ color: 'var(--text-heading)', fontSize: '0.85rem', fontWeight: 600 }}>{investorDetails.investor.panNumber || 'Not provided'}</div>
                                            </div>
                                            <div>
                                                <div style={{ fontSize: '0.7rem', color: 'var(--subtle-text)', marginBottom: 4 }}>Joined Date</div>
                                                <div style={{ color: 'var(--text-heading)', fontSize: '0.85rem', fontWeight: 600 }}>{new Date(investorDetails.investor.createdAt).toLocaleDateString()}</div>
                                            </div>
                                        </div>

                                        <h3 style={{ color: 'var(--text-heading)', fontSize: '1rem', marginTop: '2rem', marginBottom: '1rem', fontFamily: 'Outfit,sans-serif' }}>Notes</h3>
                                        <div style={{ background: 'var(--stat-bg)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                            {investorDetails.investor.notes && investorDetails.investor.notes.map((note, i) => (
                                                <div key={i} style={{ borderBottom: i < investorDetails.investor.notes.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none', paddingBottom: i < investorDetails.investor.notes.length - 1 ? '1rem' : 0 }}>
                                                    <div style={{ fontSize: '0.8rem', color: 'var(--text-heading)', marginBottom: 4 }}>{note.text}</div>
                                                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.65rem', color: 'var(--subtle-text)' }}>
                                                        <span>{note.author || 'Admin'}</span>
                                                        <span>{new Date(note.date).toLocaleString()}</span>
                                                    </div>
                                                </div>
                                            ))}
                                            {(!investorDetails.investor.notes || investorDetails.investor.notes.length === 0) && (
                                                <div style={{ color: 'var(--subtle-text)', fontSize: '0.8rem', textAlign: 'center' }}>No notes yet.</div>
                                            )}

                                            <div style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                                <textarea className="input-field" placeholder="Add a note..." value={newNote} onChange={e => setNewNote(e.target.value)} style={{ minHeight: 60, padding: '0.5rem', fontSize: '0.8rem' }} />
                                                <button onClick={handleAddNote} disabled={actionLoading || !newNote.trim()} style={{ background: 'linear-gradient(135deg,#5a6ef0,#7b95f6)', color: 'var(--text-heading)', border: 'none', padding: '0.4rem', borderRadius: 6, fontSize: '0.75rem', fontWeight: 600, cursor: actionLoading || !newNote.trim() ? 'default' : 'pointer', opacity: actionLoading || !newNote.trim() ? 0.5 : 1 }}>Add Note</button>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Portfolio Info */}
                                    <div>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                                            <h3 style={{ color: 'var(--text-heading)', fontSize: '1rem', fontFamily: 'Outfit,sans-serif', margin: 0 }}>Portfolio</h3>
                                            <button onClick={() => setShowAddPortfolio(!showAddPortfolio)} style={{ background: 'rgba(90,110,240,0.1)', color: '#7b95f6', border: '1px solid rgba(90,110,240,0.2)', padding: '0.3rem 0.75rem', borderRadius: 8, fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                                {showAddPortfolio ? <RiCloseLine size={14} /> : <RiAddLine size={14} />} {showAddPortfolio ? 'Cancel' : 'Add Portfolio'}
                                            </button>
                                        </div>

                                        {showAddPortfolio && (
                                            <div style={{ background: 'rgba(90,110,240,0.05)', border: '1px solid rgba(90,110,240,0.2)', borderRadius: 12, padding: '1.25rem', marginBottom: '1rem' }} className="animate-fade-in">
                                                <h4 style={{ color: 'var(--text-heading)', margin: '0 0 1rem', fontSize: '0.9rem' }}>Record New Investment</h4>
                                                <form onSubmit={handleAddPortfolio} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                                    <div>
                                                        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Investment Plan</label>
                                                        <select required className="input-field" value={portfolioForm.planId} onChange={e => setPortfolioForm({ ...portfolioForm, planId: e.target.value })}>
                                                            <option value="" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Select a plan</option>
                                                            {plans.map(p => (
                                                                <option key={p._id} value={p._id} style={{ background: '#1f2937', color: 'var(--text-heading)' }}>{p.name} ({p.targetReturn})</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                    <div>
                                                        <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Invested Amount (INR)</label>
                                                        <input required type="number" min="0" className="input-field" placeholder="e.g. 500000" value={portfolioForm.investedAmount} onChange={e => setPortfolioForm({ ...portfolioForm, investedAmount: e.target.value })} />
                                                    </div>
                                                    <button type="submit" disabled={actionLoading} style={{ background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', color: 'var(--text-heading)', border: 'none', padding: '0.75rem', borderRadius: 8, fontWeight: 600, marginTop: '0.5rem', cursor: actionLoading ? 'default' : 'pointer', opacity: actionLoading ? 0.7 : 1 }}>
                                                        {actionLoading ? 'Saving...' : 'Save Investment'}
                                                    </button>
                                                </form>
                                            </div>
                                        )}

                                        {investorDetails.portfolios && investorDetails.portfolios.length > 0 ? (
                                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                                {investorDetails.portfolios.map(p => (
                                                    <div key={p._id} style={{ background: 'var(--stat-bg)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 12, padding: '1.25rem' }}>
                                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                                            <div>
                                                                <div style={{ color: '#7b95f6', fontWeight: 700, fontSize: '1.05rem', marginBottom: 4 }}>{p.plan?.name || 'Unknown Plan'}</div>
                                                                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Target Return: {p.plan?.targetReturn || 'N/A'}</div>
                                                            </div>
                                                            <div style={{ padding: '0.25rem 0.75rem', background: p.status === 'Active' ? 'rgba(16,185,129,0.1)' : 'var(--input-bg)', color: p.status === 'Active' ? '#10b981' : 'var(--text-muted)', borderRadius: 100, fontSize: '0.7rem', fontWeight: 600 }}>
                                                                {p.status}
                                                            </div>
                                                        </div>
                                                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: 8 }}>
                                                            <div>
                                                                <div style={{ fontSize: '0.7rem', color: 'var(--subtle-text)', marginBottom: 2 }}>Invested Amount</div>
                                                                <div style={{ color: 'var(--text-heading)', fontSize: '1.1rem', fontWeight: 700 }}>{formatCurrency(p.investedAmount)}</div>
                                                            </div>
                                                            <div>
                                                                <div style={{ fontSize: '0.7rem', color: 'var(--subtle-text)', marginBottom: 2 }}>Current Value</div>
                                                                <div style={{ color: '#10b981', fontSize: '1.1rem', fontWeight: 700 }}>{formatCurrency(p.currentValue)}</div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div style={{ background: 'var(--stat-bg)', border: '1px dashed rgba(255,255,255,0.1)', borderRadius: 12, padding: '3rem', textAlign: 'center' }}>
                                                <RiBriefcaseLine size={32} color="#4b5563" style={{ marginBottom: '1rem' }} />
                                                <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No active portfolio investments yet.</div>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div style={{ padding: '4rem', textAlign: 'center', color: '#f87171' }}>Could not load investor details.</div>
                        )}
                    </div>
                </div>
            )}

            {/* Modal for Creating New Investor */}
            {showAddInvestor && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div style={{ width: '100%', maxWidth: 500, position: 'relative' }} className="glass-card animate-fade-in">
                        <button onClick={() => setShowAddInvestor(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--border-color)', border: 'none', color: 'var(--text-heading)', width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}>
                            <RiCloseLine size={18} />
                        </button>

                        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-heading)', margin: 0, fontFamily: 'Outfit,sans-serif' }}>Add New Investor</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>Manually onboard a new client to the platform.</p>
                        </div>

                        <form onSubmit={handleCreateInvestor} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Full Name *</label>
                                <input required type="text" className="input-field" placeholder="John Doe" value={addInvestorForm.name} onChange={e => setAddInvestorForm({ ...addInvestorForm, name: e.target.value })} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Email Address *</label>
                                    <input required type="email" className="input-field" placeholder="john@example.com" value={addInvestorForm.email} onChange={e => setAddInvestorForm({ ...addInvestorForm, email: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Phone Number</label>
                                    <input type="tel" className="input-field" placeholder="+91 9876543210" value={addInvestorForm.phone} onChange={e => setAddInvestorForm({ ...addInvestorForm, phone: e.target.value })} />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>KYC Status</label>
                                    <select className="input-field" value={addInvestorForm.kycStatus} onChange={e => setAddInvestorForm({ ...addInvestorForm, kycStatus: e.target.value })}>
                                        <option value="Pending" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Pending</option>
                                        <option value="Submitted" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Submitted</option>
                                        <option value="Verified" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Verified</option>
                                        <option value="Rejected" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Rejected</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Risk Profile</label>
                                    <select className="input-field" value={addInvestorForm.riskProfile} onChange={e => setAddInvestorForm({ ...addInvestorForm, riskProfile: e.target.value })}>
                                        <option value="Not Assessed" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Not Assessed</option>
                                        <option value="Low" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Low</option>
                                        <option value="Moderate" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Moderate</option>
                                        <option value="High" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>High</option>
                                        <option value="Very High" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Very High</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>PAN Number</label>
                                <input type="text" className="input-field" placeholder="ABCDE1234F" style={{ textTransform: 'uppercase' }} value={addInvestorForm.panNumber} onChange={e => setAddInvestorForm({ ...addInvestorForm, panNumber: e.target.value.toUpperCase() })} />
                            </div>

                            <button type="submit" disabled={actionLoading} style={{ background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', color: 'var(--text-heading)', border: 'none', padding: '0.75rem', borderRadius: 8, fontWeight: 600, marginTop: '1rem', cursor: actionLoading ? 'default' : 'pointer', opacity: actionLoading ? 0.7 : 1 }}>
                                {actionLoading ? 'Creating...' : 'Create Investor'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}
        </div>
    )
}
