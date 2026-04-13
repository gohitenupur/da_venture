import React, { useState, useEffect } from 'react'
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom'
import { RiExternalLinkLine, RiArrowLeftLine, RiGroupLine, RiCheckLine, RiAddLine, RiSubtractLine, RiArrowRightLine, RiSendPlane2Line, RiSunLine, RiMoonLine } from 'react-icons/ri'
import { stats, plans, team, faqs } from './utils/mockData'
import { useToast } from './hooks/useToast'
import { useTheme } from './hooks/useTheme'
import AdminLogin from './views/AdminLogin'
import AdminLayout from './views/AdminLayout'
import AdminDashboard from './views/AdminDashboard'
import AdminEnquiries from './views/AdminEnquiries'
import AdminPlans from './views/AdminPlans'
import AdminActivityLog from './views/AdminActivityLog'
import AdminSettings from './views/AdminSettings'
import AdminInvestors from './views/AdminInvestors'
import './index.css'

/* ─────────────────────────────────────────────────
   Helpers
───────────────────────────────────────────────── */
function Toast({ toast }) {
    if (!toast) return null
    return <div className={`toast toast-${toast.type}`}>{toast.message}</div>
}

/* ─────────────────────────────────────────────────
   PUBLIC SITE COMPONENTS
───────────────────────────────────────────────── */

function Navbar({ onAdminClick, theme, toggleTheme }) {
    const links = ['About', 'Plans', 'Team', 'FAQ', 'Contact']
    return (
        <nav style={{ position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100, background: 'var(--nav-bg)', backdropFilter: 'blur(16px)', borderBottom: '1px solid var(--border-color)', transition: 'background-color 0.3s ease, border-color 0.3s ease' }}>
            <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 68 }}>
                <a href="#hero" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 18, color: '#fff', fontFamily: 'Outfit,sans-serif' }}>D</span>
                    <span style={{ fontWeight: 700, fontSize: '1.15rem', color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', letterSpacing: '-0.02em', transition: 'color 0.3s ease' }}>DA <span className="gradient-text">Ventures</span></span>
                </a>
                <div style={{ display: 'flex', gap: '2rem' }}>
                    {links.map(l => <a key={l} href={`#${l.toLowerCase()}`} className="nav-link">{l}</a>)}
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                    <button onClick={toggleTheme} style={{ background: 'var(--input-bg)', border: '1px solid var(--border-color)', color: 'var(--text-heading)', borderRadius: 10, width: 36, height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'background-color 0.3s ease, border-color 0.3s ease, color 0.3s ease' }} aria-label="Toggle Theme">
                        {theme === 'light' ? <RiMoonLine size={16} /> : <RiSunLine size={16} />}
                    </button>
                    <a href="#contact" className="btn-primary" style={{ textDecoration: 'none', fontSize: '0.8rem', padding: '0.55rem 1.25rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                        <RiArrowRightLine size={14} /> Start Investing
                    </a>
                </div>
            </div>
        </nav>
    )
}

function Hero() {
    return (
        <section id="hero" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'var(--hero-bg)', padding: '8rem 1.5rem 4rem', position: 'relative', overflow: 'hidden', transition: 'background 0.3s ease' }}>
            <div style={{ position: 'absolute', top: '15%', left: '5%', width: 420, height: 420, borderRadius: '50%', background: 'radial-gradient(circle,rgba(90,110,240,0.18) 0%,transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ position: 'absolute', bottom: '10%', right: '5%', width: 360, height: 360, borderRadius: '50%', background: 'radial-gradient(circle,rgba(212,160,23,0.13) 0%,transparent 70%)', pointerEvents: 'none' }} />
            <div style={{ maxWidth: 900, width: '100%', textAlign: 'center', position: 'relative', zIndex: 2 }} className="animate-fade-in">
                <span style={{ display: 'inline-block', padding: '0.4rem 1.2rem', borderRadius: 100, background: 'rgba(90,110,240,0.15)', border: '1px solid rgba(90,110,240,0.3)', color: '#a4bbfb', fontSize: '0.8rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: '1.5rem' }}>SEBI-Compliant Investment Advisory</span>
                <h1 className="section-title" style={{ marginBottom: '1.25rem', fontSize: 'clamp(2.4rem,6vw,4rem)', lineHeight: 1.1 }}>
                    Grow Your Wealth with <br /><span className="gradient-text">Precision & Purpose</span>
                </h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.125rem', maxWidth: 640, margin: '0 auto 2.5rem', lineHeight: 1.75, transition: 'color 0.3s ease' }}>
                    DA Ventures is a private Indian investment firm delivering curated, high-conviction portfolios for discerning investors — built on discipline, transparency, and measurable results.
                </p>
                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                    <a href="#plans" className="btn-gold" style={{ textDecoration: 'none' }}>Explore Plans</a>
                    <a href="#about" className="btn-primary" style={{ textDecoration: 'none' }}>Learn More</a>
                </div>
                <p style={{ marginTop: '2.5rem', color: 'var(--subtle-text)', fontSize: '0.72rem', lineHeight: 1.6, transition: 'color 0.3s ease' }}>Investments are subject to market risk. Past performance is not indicative of future returns.<br />Please read all scheme-related documents carefully before investing.</p>
            </div>
        </section>
    )
}

function StatsBar() {
    return (
        <section style={{ background: 'var(--stat-bg)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', padding: '2.5rem 1.5rem', transition: 'background-color 0.3s ease, border-color 0.3s ease' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: '1.5rem' }}>
                {stats.map(({ label, value, icon }) => (
                    <div key={label} className="stat-badge glass-card hover-glow" style={{ transition: 'transform 0.2s' }}>
                        <span style={{ fontSize: '1.75rem' }}>{icon}</span>
                        <span style={{ fontSize: '1.6rem', fontWeight: 800, fontFamily: 'Outfit,sans-serif', color: 'var(--text-heading)', transition: 'color 0.3s ease' }}>{value}</span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 500, transition: 'color 0.3s ease' }}>{label}</span>
                    </div>
                ))}
            </div>
        </section>
    )
}

function About() {
    return (
        <section id="about" style={{ padding: '6rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '3rem', alignItems: 'center' }}>
                <div>
                    <span style={{ color: '#7b95f6', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>About Us</span>
                    <h2 className="section-title" style={{ margin: '0.75rem 0 1.25rem' }}>15 Years of Wealth<br /><span className="gradient-text">Creation</span></h2>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1rem', transition: 'color 0.3s ease' }}>Founded in 2010, DA Ventures has consistently delivered superior risk-adjusted returns to its community of high-net-worth investors, family offices, and institutional clients.</p>
                    <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, transition: 'color 0.3s ease' }}>Our investment philosophy is grounded in rigorous fundamental analysis, deep sector expertise, and an unwavering commitment to capital preservation alongside capital growth.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {[{ title: 'Data-Driven', desc: 'Every investment decision backed by quantitative and qualitative research.' }, { title: 'Transparent', desc: 'Real-time portfolio dashboards and monthly investor updates.' }, { title: 'SEBI Compliant', desc: 'Fully registered and audited. Your interests come first.' }, { title: 'Risk-Managed', desc: 'Multi-layer risk controls to protect capital in volatile markets.' }].map(({ title, desc }) => (
                        <div key={title} className="glass-card" style={{ padding: '1.25rem' }}>
                            <h4 style={{ color: 'var(--text-heading)', fontWeight: 700, marginBottom: '0.5rem', fontSize: '0.95rem', transition: 'color 0.3s ease' }}>{title}</h4>
                            <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem', lineHeight: 1.6, transition: 'color 0.3s ease' }}>{desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function Plans() {
    return (
        <section id="plans" style={{ padding: '6rem 1.5rem', background: 'var(--plan-bg)', transition: 'background-color 0.3s ease' }}>
            <div style={{ maxWidth: 1100, margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                    <span style={{ color: '#7b95f6', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Investment Plans</span>
                    <h2 className="section-title" style={{ margin: '0.75rem 0 1rem' }}>Choose Your <span className="gradient-text">Growth Path</span></h2>
                    <p style={{ color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7, transition: 'color 0.3s ease' }}>Each plan is carefully structured to balance growth, risk, and liquidity based on your investment horizon.</p>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '1.5rem' }}>
                    {plans.map(plan => (
                        <div key={plan.id} className="glass-card hover-glow" style={{ padding: '2rem', position: 'relative', transition: 'transform 0.3s', border: plan.highlight ? '1px solid rgba(240,200,67,0.4)' : undefined }}
                            onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                            onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                            {plan.highlight && <span style={{ position: 'absolute', top: '-12px', left: '50%', transform: 'translateX(-50%)', background: 'linear-gradient(135deg,#f6d860,#d4a017)', color: '#0a0b14', fontSize: '0.7rem', fontWeight: 700, padding: '0.25rem 1rem', borderRadius: 100, whiteSpace: 'nowrap' }}>MOST POPULAR</span>}
                            <h3 style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontSize: '1.3rem', fontWeight: 700, marginBottom: '0.3rem', transition: 'color 0.3s ease' }}>{plan.name}</h3>
                            <p style={{ color: '#7b95f6', fontSize: '0.78rem', fontWeight: 600, marginBottom: '1.5rem' }}>Risk: {plan.riskLevel}</p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem', marginBottom: '1.5rem' }}>
                                {[{ l: 'Min. Investment', v: plan.minInvestment }, { l: 'Target Return', v: plan.targetReturn }, { l: 'Tenure', v: plan.tenure }].map(({ l, v }) => (
                                    <div key={l} style={{ background: 'var(--input-bg)', borderRadius: '0.6rem', padding: '0.6rem 0.75rem', transition: 'background-color 0.3s ease' }}>
                                        <div style={{ color: 'var(--subtle-text)', fontSize: '0.68rem', marginBottom: 2, transition: 'color 0.3s ease' }}>{l}</div>
                                        <div style={{ color: 'var(--text-main)', fontWeight: 700, fontSize: '0.9rem', transition: 'color 0.3s ease' }}>{v}</div>
                                    </div>
                                ))}
                            </div>
                            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.75rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                {plan.features.map(f => <li key={f} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.82rem', transition: 'color 0.3s ease' }}><RiCheckLine size={14} style={{ color: '#f0c843', marginTop: 2, flexShrink: 0 }} />{f}</li>)}
                            </ul>
                            <a href="#contact" className={plan.highlight ? 'btn-gold' : 'btn-primary'} style={{ textDecoration: 'none', display: 'block', textAlign: 'center', width: '100%' }}>Get Started</a>
                        </div>
                    ))}
                </div>
                <p style={{ textAlign: 'center', color: 'var(--subtle-text)', fontSize: '0.72rem', marginTop: '2.5rem', lineHeight: 1.6, transition: 'color 0.3s ease' }}>*Target returns are based on historical portfolio performance and are not guaranteed. Investments are subject to market risks.</p>
            </div>
        </section>
    )
}

function Team() {
    return (
        <section id="team" style={{ padding: '6rem 1.5rem', maxWidth: 1100, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
                <span style={{ color: '#7b95f6', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Leadership</span>
                <h2 className="section-title" style={{ margin: '0.75rem 0 1rem' }}>Meet the <span className="gradient-text">Team</span></h2>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(250px,1fr))', gap: '1.5rem' }}>
                {team.map(({ id, name, role, bio }) => (
                    <div key={id} className="glass-card hover-glow" style={{ padding: '2rem', textAlign: 'center', transition: 'transform 0.3s' }}
                        onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-4px)'}
                        onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}>
                        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#5a6ef0,#d4a017)', margin: '0 auto 1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.75rem', fontWeight: 700, color: '#fff', fontFamily: 'Outfit,sans-serif' }}>{name.charAt(0)}</div>
                        <h3 style={{ color: 'var(--text-heading)', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.25rem', transition: 'color 0.3s ease' }}>{name}</h3>
                        <p style={{ color: '#7b95f6', fontSize: '0.78rem', fontWeight: 600, marginBottom: '0.75rem' }}>{role}</p>
                        <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', lineHeight: 1.65, transition: 'color 0.3s ease' }}>{bio}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

function FAQ() {
    const [open, setOpen] = useState(null)
    return (
        <section id="faq" style={{ padding: '6rem 1.5rem', background: 'var(--plan-bg)', transition: 'background-color 0.3s ease' }}>
            <div style={{ maxWidth: 760, margin: '0 auto' }}>
                <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                    <span style={{ color: '#7b95f6', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>FAQ</span>
                    <h2 className="section-title" style={{ margin: '0.75rem 0' }}>Common <span className="gradient-text">Questions</span></h2>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {faqs.map(({ q, a }, i) => (
                        <div key={i} className="glass-card" style={{ overflow: 'hidden' }}>
                            <button onClick={() => setOpen(open === i ? null : i)} style={{ width: '100%', textAlign: 'left', padding: '1.25rem 1.5rem', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', color: 'var(--text-heading)', fontWeight: 600, fontSize: '0.95rem', fontFamily: 'Inter,sans-serif', transition: 'color 0.3s ease' }}>
                                {q}
                                <span style={{ flexShrink: 0, color: '#7b95f6', transition: 'transform 0.25s' }}>
                                    {open === i ? <RiSubtractLine size={18} /> : <RiAddLine size={18} />}
                                </span>
                            </button>
                            {open === i && <div style={{ padding: '0 1.5rem 1.25rem', color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.75, transition: 'color 0.3s ease' }} className="animate-fade-in">{a}</div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

function Contact({ showToast }) {
    const [form, setForm] = useState({ name: '', email: '', phone: '', amount: '', message: '' })
    const [loading, setLoading] = useState(false)
    const handleSubmit = async (e) => {
        e.preventDefault(); setLoading(true)
        try {
            const url = import.meta.env.VITE_API_URL ? `${import.meta.env.VITE_API_URL}/api/enquiries` : 'http://localhost:5000/api/enquiries'
            const res = await fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const data = await res.json();

            if (res.ok) {
                showToast('Thank you! Our team will contact you within 24 business hours.', 'success')
                setForm({ name: '', email: '', phone: '', amount: '', message: '' })
            } else {
                showToast(data.message || 'Submission failed. Please try again.', 'error')
            }
        } catch (error) { console.error('Enquiry submission error:', error); showToast('Submission failed. Server unreachable.', 'error') }
        finally { setLoading(false) }
    }
    return (
        <section id="contact" style={{ padding: '6rem 1.5rem', maxWidth: 700, margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                <span style={{ color: '#7b95f6', fontWeight: 600, fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Contact Us</span>
                <h2 className="section-title" style={{ margin: '0.75rem 0 1rem' }}>Start Your <span className="gradient-text">Journey</span></h2>
                <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, transition: 'color 0.3s ease' }}>Fill in your details and a dedicated relationship manager will reach out within 24 business hours.</p>
            </div>
            <form className="glass-card" style={{ padding: '2.5rem' }} onSubmit={handleSubmit}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <input className="input-field" placeholder="Full Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
                    <input className="input-field" type="email" placeholder="Email *" required value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                    <input className="input-field" placeholder="Phone" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                    <input className="input-field" placeholder="Investment Amount (₹)" value={form.amount} onChange={e => setForm({ ...form, amount: e.target.value })} />
                </div>
                <textarea className="input-field" rows={4} placeholder="Your message or query..." style={{ resize: 'vertical', marginBottom: '1.5rem' }} value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} />
                <button type="submit" className="btn-gold" style={{ width: '100%', justifyContent: 'center', opacity: loading ? 0.7 : 1, display: 'flex', alignItems: 'center', gap: '0.4rem' }} disabled={loading}>
                    <RiSendPlane2Line size={15} />{loading ? 'Submitting...' : 'Submit Enquiry'}
                </button>
                <p style={{ color: 'var(--subtle-text)', fontSize: '0.7rem', textAlign: 'center', marginTop: '1rem', lineHeight: 1.6, transition: 'color 0.3s ease' }}>DA Ventures does not solicit deposits. All engagements are advisory in nature as per SEBI guidelines.</p>
            </form>
        </section>
    )
}

function Footer() {
    return (
        <footer style={{ background: 'var(--footer-bg)', borderTop: '1px solid var(--border-color)', padding: '2.5rem 1.5rem', textAlign: 'center', transition: 'background-color 0.3s ease, border-color 0.3s ease' }}>
            <p style={{ color: 'var(--text-heading)', fontFamily: 'Outfit,sans-serif', fontWeight: 700, fontSize: '1.1rem', marginBottom: '0.5rem', transition: 'color 0.3s ease' }}>DA <span className="gradient-text">Ventures</span></p>
            <p style={{ color: 'var(--subtle-text)', fontSize: '0.75rem', lineHeight: 1.7, maxWidth: 720, margin: '0 auto 1rem', transition: 'color 0.3s ease' }}>SEBI Registered Investment Adviser. Registration No: [9876543210] | Mumbai, Maharashtra, India<br />Investments are subject to market risks. Past performance is not indicative of future returns.</p>
            <p style={{ color: 'var(--subtle-text)', fontSize: '0.7rem', transition: 'color 0.3s ease' }}>© {new Date().getFullYear()} DA Ventures. All rights reserved. | Developed by Nupur Gohite</p>
        </footer>
    )
}

/* ─────────────────────────────────────────────────
   ADMIN PANEL ROUTER
───────────────────────────────────────────────── */
function AdminPanel() {
    const navigate = useNavigate()
    const [isAuthenticated, setIsAuthenticated] = useState(
        () => !!localStorage.getItem('da_admin_token')
    )
    const [activePage, setActivePage] = useState('dashboard')

    const handleLogin = () => setIsAuthenticated(true)
    const handleLogout = () => { localStorage.removeItem('da_admin_token'); setIsAuthenticated(false) }

    if (!isAuthenticated) return <AdminLogin onLogin={handleLogin} />

    const pages = {
        dashboard: <AdminDashboard />,
        enquiries: <AdminEnquiries />,
        plans: <AdminPlans />,
        activity: <AdminActivityLog />,
        settings: <AdminSettings />,
        investors: <AdminInvestors />,
    }

    return (
        <AdminLayout activePage={activePage} setActivePage={setActivePage} onLogout={handleLogout}>
            {/* Back to site button */}
            <div style={{ marginBottom: '1.5rem' }}>
                <button onClick={() => navigate('/')} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#9ca3af', borderRadius: 8, padding: '0.4rem 1rem', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <RiArrowLeftLine size={14} /> Back to Website
                </button>
            </div>
            {pages[activePage]}
        </AdminLayout>
    )
}

/* ─────────────────────────────────────────────────
   APP ROOT
───────────────────────────────────────────────── */
function MainSite({ showToast }) {
    const navigate = useNavigate()
    const { theme, toggleTheme } = useTheme()
    return (
        <>
            <Navbar onAdminClick={() => navigate('/admin/login')} theme={theme} toggleTheme={toggleTheme} />
            <main>
                <Hero />
                <StatsBar />
                <About />
                <Plans />
                <Team />
                <FAQ />
                <Contact showToast={showToast} />
            </main>
            <Footer />
        </>
    )
}

function AppContent() {
    const { toast, showToast } = useToast()

    return (
        <>
            <Routes>
                <Route path="/" element={<MainSite showToast={showToast} />} />
                <Route path="/admin/*" element={<AdminPanel />} />
            </Routes>
            <Toast toast={toast} />
        </>
    )
}

export default function App() {
    return (
        <Router>
            <AppContent />
        </Router>
    )
}
