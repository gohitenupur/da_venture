import React, { useState, useEffect } from 'react'
import { RiBarChartLine, RiArrowUpLine, RiEditLine, RiAddLine, RiCloseLine } from 'react-icons/ri'
import { useToast } from '../hooks/useToast'

export default function AdminPlans() {
    const [plans, setPlans] = useState([])
    const [loading, setLoading] = useState(true)
    const [actionLoading, setActionLoading] = useState(false)
    const { toast, showToast } = useToast()

    const [showModal, setShowModal] = useState(false)
    const [editingPlan, setEditingPlan] = useState(null)
    const [planForm, setPlanForm] = useState({
        name: '', riskLevel: 'Moderate', minInvestment: '', targetReturn: '', tenure: ''
    })

    useEffect(() => {
        fetchPlans()
    }, [])

    const fetchPlans = async () => {
        try {
            setLoading(true)
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/plans` : 'http://localhost:5000/api/plans'
            const res = await fetch(url)
            const data = await res.json()
            if (data.success) {
                setPlans(data.data)
            }
        } catch (err) {
            console.error('Failed to fetch plans', err)
        } finally {
            setLoading(false)
        }
    }

    const openCreateModal = () => {
        setEditingPlan(null)
        setPlanForm({ name: '', riskLevel: 'Moderate', minInvestment: '', targetReturn: '', tenure: '' })
        setShowModal(true)
    }

    const openEditModal = (plan) => {
        setEditingPlan(plan)
        setPlanForm({
            name: plan.name,
            riskLevel: plan.riskLevel,
            minInvestment: plan.minInvestment,
            targetReturn: plan.targetReturn,
            tenure: plan.tenure
        })
        setShowModal(true)
    }

    const handleSavePlan = async (e) => {
        e.preventDefault()
        try {
            setActionLoading(true)
            const token = localStorage.getItem('da_admin_token')
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/plans${editingPlan ? `/${editingPlan._id}` : ''}` : `http://localhost:5000/api/plans${editingPlan ? `/${editingPlan._id}` : ''}`

            const res = await fetch(url, {
                method: editingPlan ? 'PUT' : 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(planForm)
            })

            const data = await res.json()
            if (data.success) {
                showToast(editingPlan ? 'Plan updated successfully' : 'Plan created successfully', 'success')
                setShowModal(false)
                fetchPlans()
            } else {
                showToast(data.message || 'Failed to save plan', 'error')
            }
        } catch (err) {
            showToast('Error saving plan', 'error')
        } finally {
            setActionLoading(false)
        }
    }

    const formatCurrency = (amount) => {
        if (amount >= 10000000) return `₹ ${(amount / 10000000).toFixed(2)} Cr`
        if (amount >= 100000) return `₹ ${(amount / 100000).toFixed(2)} L`
        return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)
    }

    const totalPortfolioAUM = plans.reduce((acc, plan) => acc + (plan.totalAUMNumber || 0), 0)

    // Vibrant colors for the distribution graph
    const chartColors = ['#5a6ef0', '#d4a017', '#10b981', '#ec4899', '#8b5cf6', '#0ea5e9']

    return (
        <div className="animate-fade-in" style={{ position: 'relative' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '1.5rem' }}>
                <button
                    onClick={openCreateModal}
                    style={{ background: 'linear-gradient(135deg,#5a6ef0,#7b95f6)', color: 'var(--text-heading)', border: 'none', padding: '0.6rem 1.25rem', borderRadius: 8, fontSize: '0.85rem', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.4rem' }}
                >
                    <RiAddLine size={18} /> Add New Plan
                </button>
            </div>

            {loading ? (
                <div style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)', fontFamily: 'Outfit,sans-serif' }}>Loading plans...</div>
            ) : plans.length === 0 ? (
                <div className="glass-card" style={{ padding: '4rem', textAlign: 'center', color: 'var(--text-muted)' }}>No plans created yet. Add a new plan to start accepting portfolios.</div>
            ) : (
                <>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
                        {plans.map(plan => (
                            <div key={plan._id} className="glass-card hover-glow" style={{ padding: '1.75rem', transition: 'transform 0.2s' }}
                                onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                                onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem' }}>
                                    <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.1rem', margin: 0 }}>{plan.name}</h3>
                                    <span style={{ background: 'rgba(16,185,129,0.15)', color: '#10b981', border: '1px solid rgba(16,185,129,0.3)', borderRadius: 100, padding: '0.2rem 0.75rem', fontSize: '0.7rem', fontWeight: 700, textTransform: 'uppercase' }}>Active</span>
                                </div>
                                {[
                                    { label: 'Active Investors', value: plan.activeInvestors.toLocaleString(), highlight: false },
                                    { label: 'Total AUM', value: formatCurrency(plan.totalAUMNumber || 0), highlight: false },
                                    { label: 'Avg. Return', value: plan.avgReturn || '0%', highlight: true },
                                    { label: 'Target Return', value: plan.targetReturn, highlight: false },
                                    { label: 'Risk Level', value: plan.riskLevel, highlight: false },
                                    { label: 'Min Investment', value: plan.minInvestment, highlight: false }
                                ].map(({ label, value, highlight }) => (
                                    <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0.6rem 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                                        <span style={{ color: 'var(--subtle-text)', fontSize: '0.75rem' }}>{label}</span>
                                        <span style={{ color: highlight ? '#10b981' : '#d1d5db', fontWeight: 600, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                                            {highlight && <RiArrowUpLine size={12} />}{value}
                                        </span>
                                    </div>
                                ))}
                                <button onClick={() => openEditModal(plan)} className="btn-primary" style={{ width: '100%', justifyContent: 'center', marginTop: '1.25rem', fontSize: '0.78rem', padding: '0.55rem', display: 'flex', alignItems: 'center', gap: '0.4rem', background: 'var(--input-bg)', color: 'var(--text-heading)', border: '1px solid rgba(255,255,255,0.1)' }}>
                                    <RiEditLine size={14} /> Edit Plan Details
                                </button>
                            </div>
                        ))}
                    </div>

                    {/* AUM Distribution */}
                    {totalPortfolioAUM > 0 && (
                        <div className="glass-card" style={{ padding: '1.75rem' }}>
                            <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1rem', marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                <RiBarChartLine size={18} color="#7b95f6" /> Dynamic AUM Distribution
                            </h3>
                            {plans.map((plan, index) => {
                                const aum = plan.totalAUMNumber || 0
                                if (aum === 0) return null
                                const pct = totalPortfolioAUM > 0 ? ((aum / totalPortfolioAUM) * 100).toFixed(1) : 0
                                const color = chartColors[index % chartColors.length]
                                return (
                                    <div key={plan._id} style={{ marginBottom: '1rem' }}>
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.4rem' }}>
                                            <span style={{ color: '#d1d5db', fontSize: '0.82rem', fontWeight: 600 }}>{plan.name}</span>
                                            <span style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>{formatCurrency(aum)} ({pct}%)</span>
                                        </div>
                                        <div style={{ height: 8, borderRadius: 100, background: 'var(--border-color)', overflow: 'hidden' }}>
                                            <div style={{ height: '100%', width: `${pct}%`, background: `linear-gradient(90deg,${color},${color}99)`, borderRadius: 100, transition: 'width 1s cubic-bezier(0.4, 0, 0.2, 1)' }} />
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    )}
                </>
            )}

            {/* Modal for Creating / Editing Plan */}
            {showModal && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(4px)', zIndex: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}>
                    <div style={{ width: '100%', maxWidth: 550, position: 'relative' }} className="glass-card animate-fade-in">
                        <button onClick={() => setShowModal(false)} style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'var(--border-color)', border: 'none', color: 'var(--text-heading)', width: 28, height: 28, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', zIndex: 10 }}>
                            <RiCloseLine size={18} />
                        </button>

                        <div style={{ padding: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
                            <h2 style={{ fontSize: '1.25rem', color: 'var(--text-heading)', margin: 0, fontFamily: 'Outfit,sans-serif' }}>{editingPlan ? 'Edit Plan Details' : 'Create New Plan'}</h2>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', margin: '0.25rem 0 0' }}>Configure the rules and metrics of this investment product.</p>
                        </div>

                        <form onSubmit={handleSavePlan} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div>
                                <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Plan Name *</label>
                                <input required type="text" className="input-field" placeholder="e.g. Growth Plan" value={planForm.name} onChange={e => setPlanForm({ ...planForm, name: e.target.value })} />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Risk Level *</label>
                                    <select required className="input-field" value={planForm.riskLevel} onChange={e => setPlanForm({ ...planForm, riskLevel: e.target.value })}>
                                        <option value="Low" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Low</option>
                                        <option value="Moderate" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Moderate</option>
                                        <option value="High" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>High</option>
                                        <option value="Very High" style={{ background: '#1f2937', color: 'var(--text-heading)' }}>Very High</option>
                                    </select>
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Target Return *</label>
                                    <input required type="text" className="input-field" placeholder="e.g. 12-15% p.a." value={planForm.targetReturn} onChange={e => setPlanForm({ ...planForm, targetReturn: e.target.value })} />
                                </div>
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Min Investment *</label>
                                    <input required type="text" className="input-field" placeholder="e.g. ₹ 50 Lakhs" value={planForm.minInvestment} onChange={e => setPlanForm({ ...planForm, minInvestment: e.target.value })} />
                                </div>
                                <div>
                                    <label style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.4rem' }}>Tenure *</label>
                                    <input required type="text" className="input-field" placeholder="e.g. 3+ Years" value={planForm.tenure} onChange={e => setPlanForm({ ...planForm, tenure: e.target.value })} />
                                </div>
                            </div>

                            <button type="submit" disabled={actionLoading} style={{ background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', color: 'var(--text-heading)', border: 'none', padding: '0.75rem', borderRadius: 8, fontWeight: 600, marginTop: '1rem', cursor: actionLoading ? 'default' : 'pointer', opacity: actionLoading ? 0.7 : 1 }}>
                                {actionLoading ? 'Saving...' : (editingPlan ? 'Save Changes' : 'Create Plan')}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            {toast && <div className={`toast toast-${toast.type}`}>{toast.message}</div>}

        </div>
    )
}
