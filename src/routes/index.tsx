import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef, useState } from 'react'

export const Route = createFileRoute('/')({
  component: HandlHome,
})

const WA_LINK = 'https://wa.me/2347033689434'

// ─── Icons ───────────────────────────────────────────────────────────────────

function HandlLogo({ size = 36 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <rect width="40" height="40" rx="10" fill="#FF6A00" />
      <text x="50%" y="50%" dominantBaseline="central" textAnchor="middle"
        fontFamily="Syne, sans-serif" fontWeight="800" fontSize="22" fill="white">
        H
      </text>
    </svg>
  )
}

function IconWhatsApp({ size = 24, color = 'white' }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M12 0C5.373 0 0 5.373 0 12c0 2.124.553 4.12 1.523 5.855L0 24l6.335-1.498A11.944 11.944 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.797 9.797 0 01-5.003-1.374l-.36-.213-3.72.879.938-3.618-.234-.372A9.786 9.786 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z"/>
    </svg>
  )
}

function IconInstagram({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
    </svg>
  )
}

function IconFacebook({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
    </svg>
  )
}

function IconTwitterX({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
    </svg>
  )
}

function IconPhone({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.09 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .18h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"/>
    </svg>
  )
}

function IconCheck({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"/>
    </svg>
  )
}

function IconArrow({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12"/>
      <polyline points="12 5 19 12 12 19"/>
    </svg>
  )
}

// Service Icons as SVGs
function ServiceIcon({ type }: { type: string }) {
  const icons: Record<string, JSX.Element> = {
    plumbing: (
      <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
        <path d="M16 8h4a4 4 0 014 4v8H12v-8a4 4 0 014-4z" fill="#FF6A00" opacity="0.2"/>
        <rect x="10" y="20" width="12" height="4" rx="2" fill="#FF6A00"/>
        <path d="M16 24v8a8 8 0 008 8h8" stroke="#0B1F3A" strokeWidth="2.5" strokeLinecap="round"/>
        <circle cx="36" cy="40" r="4" stroke="#0B1F3A" strokeWidth="2.5"/>
        <path d="M16 8v-4M20 8v-4" stroke="#0B1F3A" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M12 8h8" stroke="#0B1F3A" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
    electrical: (
      <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
        <polygon points="26,6 14,26 22,26 18,42 34,22 26,22" fill="#FF6A00" opacity="0.2" stroke="#0B1F3A" strokeWidth="2" strokeLinejoin="round"/>
        <polygon points="26,6 14,26 22,26 18,42 34,22 26,22" stroke="#FF6A00" strokeWidth="2" fill="none" strokeLinejoin="round"/>
      </svg>
    ),
    ac: (
      <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
        <rect x="6" y="12" width="36" height="16" rx="4" fill="#FF6A00" opacity="0.15" stroke="#0B1F3A" strokeWidth="2"/>
        <line x1="12" y1="20" x2="36" y2="20" stroke="#FF6A00" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 28v4M24 28v6M32 28v4" stroke="#0B1F3A" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="32" cy="15" r="3" fill="#FF6A00"/>
      </svg>
    ),
    cleaning: (
      <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
        <path d="M20 8c0 0-2 6 2 10s10 2 10 2" stroke="#FF6A00" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M22 18L10 38" stroke="#0B1F3A" strokeWidth="3" strokeLinecap="round"/>
        <ellipse cx="10" cy="40" rx="6" ry="3" fill="#FF6A00" opacity="0.3"/>
        <circle cx="28" cy="12" r="6" fill="#FF6A00" opacity="0.2" stroke="#0B1F3A" strokeWidth="2"/>
      </svg>
    ),
    handyman: (
      <svg viewBox="0 0 48 48" fill="none" width="32" height="32">
        <path d="M8 38L28 18" stroke="#0B1F3A" strokeWidth="3" strokeLinecap="round"/>
        <rect x="26" y="6" width="8" height="16" rx="2" transform="rotate(45 26 6)" fill="#FF6A00" opacity="0.3" stroke="#FF6A00" strokeWidth="1.5"/>
        <circle cx="10" cy="40" r="4" fill="#FF6A00" opacity="0.2" stroke="#0B1F3A" strokeWidth="2"/>
        <path d="M32 8l6 6-4 4-6-6z" fill="#0B1F3A" opacity="0.4"/>
      </svg>
    ),
  }
  return (
    <div style={{ width: 64, height: 64, background: 'rgba(255,106,0,0.08)', borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {icons[type]}
    </div>
  )
}

// ─── Components ──────────────────────────────────────────────────────────────

function BookNowBtn({ size = 'default', className = '' }: { size?: 'default' | 'lg' | 'sm'; className?: string }) {
  const cls = size === 'lg' ? 'btn-book btn-book-lg' : size === 'sm' ? 'btn-book btn-book-sm' : 'btn-book'
  return (
    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className={`${cls} ${className}`}>
      <IconWhatsApp size={size === 'sm' ? 16 : 20} />
      BOOK NOW
      <IconArrow size={14} />
    </a>
  )
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a href="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <HandlLogo size={32} />
          <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, color: 'white', letterSpacing: '-0.02em' }}>handl</span>
        </a>
        
        {/* Desktop Links */}
        <div className="hide-on-mobile" style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
          <a href="#services" style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'white')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}>
            Services
          </a>
          <a href="#pricing" style={{ color: 'rgba(255,255,255,0.75)', fontSize: 14, fontWeight: 500, textDecoration: 'none', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'white')}
            onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.75)')}>
            Pricing
          </a>
          <BookNowBtn size="sm" />
        </div>

        {/* Mobile Toggle */}
        <button 
          onClick={() => setMenuOpen(!menuOpen)}
          className="show-on-mobile" 
          style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: 4 }}
        >
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
          )}
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      {menuOpen && (
        <div style={{ position: 'fixed', inset: 0, background: 'var(--navy)', zIndex: 45, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 32, padding: 40, animation: 'fadeIn 0.3s ease' }}>
          <a href="#services" onClick={() => setMenuOpen(false)} style={{ color: 'white', fontSize: 24, fontWeight: 700, textDecoration: 'none' }}>Services</a>
          <a href="#pricing" onClick={() => setMenuOpen(false)} style={{ color: 'white', fontSize: 24, fontWeight: 700, textDecoration: 'none' }}>Pricing</a>
          <a href="#how-it-works" onClick={() => setMenuOpen(false)} style={{ color: 'white', fontSize: 24, fontWeight: 700, textDecoration: 'none' }}>How it works</a>
          <BookNowBtn size="lg" />
        </div>
      )}
    </>
  )
}

function HeroSection() {
  return (
    <section className="hero-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: 100, paddingBottom: 60 }}>
      <div className="grid-overlay" />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div style={{ maxWidth: 720 }}>
          {/* Trust pill */}
          <div className="animate-fade-up" style={{ marginBottom: 24 }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(255,106,0,0.15)', border: '1px solid rgba(255,106,0,0.3)', borderRadius: 100, padding: '6px 14px', fontSize: 13, fontWeight: 600, color: '#FF8533' }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#FF6A00', display: 'inline-block', animation: 'pulse-ring 1.5s ease-out infinite' }} />
              Uber for home services, built for Lagos
            </span>
          </div>

          {/* Headline */}
          <h1 className="animate-fade-up-delay-1" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(40px, 10vw, 88px)', lineHeight: 1.05, color: 'white', marginBottom: 24, letterSpacing: '-0.03em' }}>
            Home repairs.<br />
            <span style={{ color: '#FF6A00' }}>Handled.</span>
          </h1>

          {/* Subtext */}
          <p className="animate-fade-up-delay-2" style={{ fontSize: 'clamp(17px, 3vw, 21px)', color: 'rgba(255,255,255,0.75)', lineHeight: 1.65, marginBottom: 36, maxWidth: 520 }}>
            Book trusted artisans in minutes. Fast, reliable, and verified — right in Lagos.
          </p>

          {/* CTAs */}
          <div className="animate-fade-up-delay-3" style={{ display: 'flex', flexWrap: 'wrap', gap: 20, marginBottom: 48, alignItems: 'center' }}>
            <BookNowBtn size="lg" className="w-full sm:w-auto" />
            <a href="#how-it-works" style={{ color: 'rgba(255,255,255,0.8)', fontSize: 15, fontWeight: 600, textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 6 }}>
              See how it works <IconArrow size={14} />
            </a>
          </div>

          {/* Trust badges */}
          <div className="animate-fade-up-delay-4" style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {[
              { icon: '✓', label: 'Verified Pros' },
              { icon: '₦', label: 'Upfront Pricing' },
              { icon: '→', label: 'Pay After' },
            ].map(b => (
              <span key={b.label} className="trust-badge">
                <span style={{ color: '#FF6A00', fontWeight: 700 }}>{b.icon}</span>
                {b.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="container" style={{ position: 'relative', zIndex: 1, marginTop: 'auto', paddingTop: 40 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 0, borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: 32 }}>
          {[
            { value: '1,000+', label: 'Homes' },
            { value: '< 5 min', label: 'Response' },
            { value: '4.9 ★', label: 'Rating' },
            { value: '24/7', label: 'Available' },
          ].map((s, i) => (
            <div key={s.label} style={{ flex: '1 1 120px', padding: '0 16px', borderRight: (i < 3) ? '1px solid rgba(255,255,255,0.1)' : 'none', marginBottom: 24, textAlign: 'center' }}>
              <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(20px, 5vw, 36px)', color: 'white', letterSpacing: '-0.02em' }}>{s.value}</div>
              <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)', fontWeight: 500, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 640px) {
          .trust-badge { padding: 6px 12px; fontSize: 12px; }
          .hero-bg .container .animate-fade-up-delay-3 { flex-direction: column; align-items: flex-start; }
          .hero-bg .container .animate-fade-up-delay-3 a { width: 100%; justify-content: center; }
        }
      `}</style>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Describe your issue',
      desc: 'Tell us what needs fixing via WhatsApp. Quick, simple, no forms.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
        </svg>
      ),
    },
    {
      num: '02',
      title: 'Get matched instantly',
      desc: 'We connect you with a verified artisan in your area within minutes.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
        </svg>
      ),
    },
    {
      num: '03',
      title: 'Pay after service',
      desc: 'Artisan arrives, fixes the issue. You only pay when the job is done.',
      icon: (
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="20 6 9 17 4 12"/>
        </svg>
      ),
    },
  ]

  return (
    <section id="how-it-works" style={{ padding: '96px 0', background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 64 }}>
          <span className="section-label">How It Works</span>
          <h2 className="section-title">Fixed in 3 simple steps</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 32, position: 'relative' }}>
          {steps.map((step, i) => (
            <div key={step.num} style={{ position: 'relative' }}>
              <div className="card" style={{ textAlign: 'center', padding: '40px 32px', position: 'relative', overflow: 'hidden' }}>
                {/* Background number - hidden on mobile to avoid overlap */}
                <div className="hide-on-mobile" style={{ position: 'absolute', top: -10, right: 16, fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 96, color: 'rgba(11,31,58,0.04)', lineHeight: 1, userSelect: 'none' }}>
                  {step.num}
                </div>
                {/* Icon circle */}
                <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg, #0B1F3A, #132d52)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px', color: '#FF6A00', boxShadow: '0 8px 24px rgba(11,31,58,0.2)' }}>
                  {step.icon}
                </div>
                {/* Step number badge */}
                <div style={{ position: 'absolute', top: 20, left: 20, width: 28, height: 28, borderRadius: '50%', background: '#FF6A00', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: 'white' }}>
                  {i + 1}
                </div>
                <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 20, color: 'var(--navy)', marginBottom: 12 }}>{step.title}</h3>
                <p style={{ fontSize: 15, color: 'var(--text-muted)', lineHeight: 1.65 }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <BookNowBtn />
        </div>
      </div>
    </section>
  )
}

function ServicesSection() {
  const services = [
    { type: 'plumbing', name: 'Plumbing', desc: 'Leaky taps, burst pipes, drainage issues — sorted fast.' },
    { type: 'electrical', name: 'Electrical', desc: 'Wiring, installations, faults & power solutions.' },
    { type: 'ac', name: 'AC Repair', desc: 'Service, repair & installation for all AC brands.' },
    { type: 'cleaning', name: 'Cleaning', desc: 'Deep cleaning, post-construction & routine tidying.' },
    { type: 'handyman', name: 'General Handyman', desc: 'Painting, furniture assembly, minor repairs & more.' },
  ]

  return (
    <section id="services" style={{ padding: '96px 0', background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ marginBottom: 56 }}>
          <span className="section-label">Our Services</span>
          <h2 className="section-title">What do you need fixed?</h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', marginTop: 12, maxWidth: 480 }}>From emergency plumbing to routine cleaning — we have verified experts for every job.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {services.map(s => (
            <div key={s.type} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <ServiceIcon type={s.type} />
                <h3 className="show-on-mobile" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 18, color: 'var(--navy)' }}>{s.name}</h3>
              </div>
              <div>
                <h3 className="hide-on-mobile" style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--navy)', marginBottom: 8 }}>{s.name}</h3>
                <p style={{ fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.6 }}>{s.desc}</p>
              </div>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-book btn-book-sm" style={{ marginTop: 'auto', alignSelf: 'stretch', justifyContent: 'center' }}>
                <IconWhatsApp size={14} />
                BOOK NOW
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function WhyHandl() {
  const reasons = [
    { icon: '🛡', title: 'Verified Artisans', desc: 'Background-checked and skill-tested before joining.' },
    { icon: '⚡', title: 'Under 5 Min Match', desc: 'Fastest artisan matching in Lagos.' },
    { icon: '₦', title: 'Pay After Service', desc: 'Pay only when the job is done right.' },
    { icon: '📍', title: 'Lagos-Wide', desc: 'Lekki, VI, Ikeja, Yaba, Surulere & more.' },
    { icon: '💬', title: 'WhatsApp Booking', desc: 'No app needed. Just send a message.' },
    { icon: '🏆', title: '1,000+ Homes', desc: 'Trusted by homeowners across Lagos.' },
  ]

  return (
    <section style={{ padding: '96px 0', background: 'var(--navy)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 60, alignItems: 'center' }}>
          <div>
            <span className="section-label">Why Handl</span>
            <h2 className="section-title section-title-white" style={{ marginBottom: 20 }}>Built for Lagos.<br />Trusted by thousands.</h2>
            <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.6)', lineHeight: 1.7, marginBottom: 36 }}>
              We know what it's like to wait 3 days for a plumber who never shows up. Handl was built to change that — fast, transparent, and reliable.
            </p>
            <BookNowBtn size="lg" className="w-full sm:w-auto" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 16 }}>
            {reasons.map(r => (
              <div key={r.title} style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 16, padding: '20px', transition: 'background 0.2s, transform 0.2s', cursor: 'default' }}
                onMouseEnter={e => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,106,0,0.12)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLDivElement).style.background = 'rgba(255,255,255,0.06)'; (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)'; }}>
                <div style={{ fontSize: 24, marginBottom: 10 }}>{r.icon}</div>
                <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, color: 'white', marginBottom: 6 }}>{r.title}</h4>
                <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.55)', lineHeight: 1.6 }}>{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function PricingSection() {
  return (
    <section id="pricing" style={{ padding: '96px 0', background: 'white' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="section-label">Pricing</span>
          <h2 className="section-title">Simple. Transparent. Fair.</h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', marginTop: 12 }}>No hidden charges. No surprises.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24, maxWidth: 760, margin: '0 auto' }}>
          {/* Standard */}
          <div className="card" style={{ padding: 40, border: '2px solid var(--border)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'var(--navy)' }} />
            <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Standard</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 48, color: 'var(--navy)', letterSpacing: '-0.03em' }}>₦5,000</span>
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24, lineHeight: 1.5 }}>Inspection fee. Final price confirmed after assessment.</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {['Expert inspection', 'Free written quote', 'No hidden charges', 'Pay after service'].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--navy)' }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,106,0,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#FF6A00' }}>
                    <IconCheck size={12} />
                  </span>
                  {f}
                </div>
              ))}
            </div>
            <BookNowBtn />
          </div>

          {/* Urgent */}
          <div className="card" style={{ padding: 40, border: '2px solid #FF6A00', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: 'var(--orange)' }} />
            <div style={{ position: 'absolute', top: 16, right: 16, background: '#FF6A00', color: 'white', fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 100, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Popular</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#FF6A00', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 12 }}>Urgent</div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginBottom: 8 }}>
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 48, color: 'var(--navy)', letterSpacing: '-0.03em' }}>₦5k+</span>
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-muted)', marginBottom: 24, lineHeight: 1.5 }}>Arrival in 2–4 hours. Small rush fee applies on top of standard pricing.</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 32 }}>
              {['Priority dispatch', '2–4 hour arrival', 'Same-day service', 'Everything in Standard'].map(f => (
                <div key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 14, color: 'var(--navy)' }}>
                  <span style={{ width: 22, height: 22, borderRadius: '50%', background: 'rgba(255,106,0,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: '#FF6A00' }}>
                    <IconCheck size={12} />
                  </span>
                  {f}
                </div>
              ))}
            </div>
            <BookNowBtn />
          </div>
        </div>
      </div>
    </section>
  )
}

function FeaturedArtisans() {
  const artisans = [
    { name: 'Tunde Adebayo', initials: 'TA', specialty: 'Plumber', rating: 4.9, jobs: 143, location: 'Lekki / VI', badge: 'Top Rated' },
    { name: 'Emeka Okafor', initials: 'EO', specialty: 'Electrician', rating: 4.8, jobs: 128, location: 'Yaba / Surulere', badge: 'Verified' },
    { name: 'Bola Adewale', initials: 'BA', specialty: 'AC Technician', rating: 4.7, jobs: 97, location: 'Ikeja / Ogba', badge: 'Verified' },
    { name: 'Ngozi Eze', initials: 'NE', specialty: 'Cleaner', rating: 4.9, jobs: 212, location: 'Ajah / Lekki', badge: 'Top Rated' },
  ]

  return (
    <section style={{ padding: '96px 0', background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ marginBottom: 56 }}>
          <span className="section-label">Meet the Team</span>
          <h2 className="section-title">Featured Artisans</h2>
          <p style={{ fontSize: 17, color: 'var(--text-muted)', marginTop: 12 }}>Every artisan is verified, trained, and rated by real customers.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {artisans.map(a => (
            <div key={a.name} className="card" style={{ padding: 24 }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
                <div className="artisan-avatar" style={{ width: 48, height: 48, fontSize: 18 }}>{a.initials}</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 16, color: 'var(--navy)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{a.name}</h3>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--orange)', fontWeight: 600 }}>{a.specialty}</div>
                  <div style={{ display: 'inline-flex', marginTop: 4, background: a.badge === 'Top Rated' ? 'rgba(255,106,0,0.1)' : 'rgba(11,31,58,0.07)', borderRadius: 100, padding: '2px 8px', fontSize: 11, fontWeight: 700, color: a.badge === 'Top Rated' ? 'var(--orange)' : 'var(--navy)', letterSpacing: '0.04em' }}>
                    {a.badge}
                  </div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 20, padding: '16px 0', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--navy)', fontFamily: 'Syne, sans-serif' }}>⭐ {a.rating}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Rating</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--navy)', fontFamily: 'Syne, sans-serif' }}>{a.jobs}+</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Jobs</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--navy)', marginTop: 2, lineHeight: 1.3 }}>{a.location}</div>
                  <div style={{ fontSize: 10, color: 'var(--text-muted)', marginTop: 2 }}>Area</div>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
                <a href={`tel:+2347033689434`} style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, background: 'rgba(11,31,58,0.06)', borderRadius: 10, padding: '12px 0', fontSize: 13, fontWeight: 600, color: 'var(--navy)', textDecoration: 'none', transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = 'rgba(11,31,58,0.12)')}
                  onMouseLeave={e => (e.currentTarget.style.background = 'rgba(11,31,58,0.06)')}>
                  <IconPhone size={14} /> Call
                </a>
                <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, background: '#25D366', borderRadius: 10, padding: '12px 0', fontSize: 13, fontWeight: 600, color: 'white', textDecoration: 'none', transition: 'background 0.2s' }}
                  onMouseEnter={e => (e.currentTarget.style.background = '#1db855')}
                  onMouseLeave={e => (e.currentTarget.style.background = '#25D366')}>
                  <IconWhatsApp size={14} /> WhatsApp
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ChatSection() {
  const [step, setStep] = useState(0)
  const chatRef = useRef<HTMLDivElement>(null)

  const messages = [
    { from: 'user', text: "I need a plumber urgently 🚨" },
    { from: 'support', text: "Sure! What's your location in Lagos?" },
    { from: 'user', text: "Lekki Phase 1" },
    { from: 'support', text: "Got it! We have 3 verified plumbers near you. Connecting you now..." },
    { from: 'support', text: "Tunde (4.9 ⭐) can be there in 45 mins. Confirm booking?" },
  ]

  useEffect(() => {
    if (step < messages.length) {
      const timer = setTimeout(() => setStep(s => s + 1), step === 0 ? 600 : 900)
      return () => clearTimeout(timer)
    }
  }, [step])

  return (
    <section style={{ padding: '96px 0', background: 'white' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 64, alignItems: 'center' }}>
          {/* Chat UI */}
          <div style={{ background: 'var(--bg)', borderRadius: 24, overflow: 'hidden', boxShadow: '0 20px 60px rgba(11,31,58,0.12)', border: '1px solid var(--border)', maxWidth: 500, margin: '0 auto' }}>
            {/* Chat header */}
            <div style={{ background: 'var(--navy)', padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <IconWhatsApp size={20} />
              </div>
              <div>
                <div style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 15, color: 'white' }}>Handl Support</div>
                <div style={{ fontSize: 12, color: '#25D366', fontWeight: 500 }}>● Online now</div>
              </div>
            </div>
            {/* Messages */}
            <div ref={chatRef} style={{ padding: '20px 16px', minHeight: 280, display: 'flex', flexDirection: 'column', gap: 12, background: 'url("data:image/svg+xml,%3Csvg width=\'20\' height=\'20\' viewBox=\'0 0 20 20\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'%23e2e8f0\' fill-opacity=\'0.3\'%3E%3Cpolygon points=\'0 0 4 0 0 4\'/%3E%3C/g%3E%3C/svg%3E")' }}>
              {messages.slice(0, step).map((m, i) => (
                <div key={i} className={m.from === 'user' ? 'chat-bubble-user' : 'chat-bubble-support'}
                  style={{ animation: 'slideInRight 0.35s ease' }}>
                  {m.text}
                </div>
              ))}
              {step < messages.length && (
                <div className="chat-bubble-support" style={{ display: 'inline-flex', gap: 4, alignItems: 'center', padding: '12px 18px' }}>
                  {[0, 1, 2].map(d => (
                    <span key={d} style={{ width: 7, height: 7, borderRadius: '50%', background: 'var(--text-muted)', animation: `bounce-gentle 1.2s ease-in-out ${d * 0.2}s infinite`, display: 'inline-block' }} />
                  ))}
                </div>
              )}
            </div>
            {/* Input mock */}
            <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 10, alignItems: 'center', background: 'white' }}>
              <div style={{ flex: 1, background: 'var(--bg)', borderRadius: 24, padding: '10px 16px', fontSize: 14, color: 'var(--text-muted)', border: '1px solid var(--border)' }}>
                Type a message...
              </div>
              <div style={{ width: 40, height: 40, borderRadius: '50%', background: '#25D366', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="white"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>
              </div>
            </div>
          </div>

          {/* Text */}
          <div style={{ textAlign: 'center', maxWidth: 600, margin: '0 auto' }}>
            <span className="section-label">Quick Quote</span>
            <h2 className="section-title" style={{ marginBottom: 20 }}>Chat to book<br />in seconds</h2>
            <p style={{ fontSize: 17, color: 'var(--text-muted)', lineHeight: 1.7, marginBottom: 32 }}>
              No apps, no forms, no stress. Just send us a WhatsApp message and we'll handle the rest — matching you with the right artisan in under 5 minutes.
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 36, textAlign: 'left', maxWidth: 400, margin: '0 auto 36px' }}>
              {[
                'Instant response from a real person',
                'We confirm artisan details before dispatch',
                'Live updates on arrival time',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 15, color: 'var(--navy)', fontWeight: 500 }}>
                  <span style={{ width: 28, height: 28, borderRadius: '50%', background: 'rgba(255,106,0,0.12)', color: '#FF6A00', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <IconCheck size={13} />
                  </span>
                  {item}
                </div>
              ))}
            </div>
            <BookNowBtn size="lg" className="w-full sm:w-auto" />
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .ChatSection-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}

function Testimonials() {
  const testimonials = [
    { text: "Fast and reliable. They fixed my wiring same day and the pricing was clear from the start. No stories!", name: "Chinedu O.", location: "Yaba", rating: 5, service: "Electrical" },
    { text: "Very professional and affordable. My AC had been dead for a week — Handl sorted it in 3 hours. Highly recommend.", name: "Sade A.", location: "Lekki", rating: 5, service: "AC Repair" },
    { text: "Booked a plumber at 8am, he was at my door by 9:30am. Pipe was fixed, no mess. Will definitely use again.", name: "Emeka N.", location: "Ikeja", rating: 5, service: "Plumbing" },
    { text: "The cleaner was thorough and very respectful. My flat looks brand new. Amazing service, worth every naira.", name: "Funmi B.", location: "Ajah", rating: 5, service: "Cleaning" },
  ]

  return (
    <section style={{ padding: '96px 0', background: 'var(--bg)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <span className="section-label">Reviews</span>
          <h2 className="section-title">Lagos homeowners love us</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {testimonials.map(t => (
            <div key={t.name} className="card" style={{ padding: 28 }}>
              {/* Stars */}
              <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
                {Array.from({ length: t.rating }).map((_, i) => (
                  <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="#f59e0b">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                ))}
              </div>
              {/* Quote */}
              <p style={{ fontSize: 15, color: 'var(--navy)', lineHeight: 1.7, marginBottom: 20, fontStyle: 'italic' }}>
                "{t.text}"
              </p>
              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 40, height: 40, borderRadius: '50%', background: 'linear-gradient(135deg, var(--navy), var(--navy-light))', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: 'var(--orange)', fontFamily: 'Syne, sans-serif', flexShrink: 0 }}>
                  {t.name[0]}
                </div>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--navy)' }}>{t.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>{t.location} · {t.service}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function FinalCTA() {
  return (
    <section style={{ padding: '96px 0', background: 'var(--navy)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 60% 50%, rgba(255,106,0,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div className="grid-overlay" />
      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <span className="section-label">Get Started</span>
        <h2 className="section-title section-title-white" style={{ marginBottom: 20, fontSize: 'clamp(32px, 8vw, 60px)' }}>
          Need something<br />fixed today?
        </h2>
        <p style={{ fontSize: 'clamp(16px, 4vw, 18px)', color: 'rgba(255,255,255,0.65)', marginBottom: 40, maxWidth: 460, margin: '0 auto 40px' }}>
          Don't wait. Our artisans are ready right now. Book on WhatsApp in under a minute.
        </p>
        <BookNowBtn size="lg" className="w-full sm:w-auto" />
        <div style={{ marginTop: 24, fontSize: 13, color: 'rgba(255,255,255,0.4)', fontWeight: 500, lineHeight: 1.5 }}>
          No registration needed · Pay after service · Lagos only
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{ background: '#07172a', padding: '48px 0 32px', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 48, marginBottom: 48 }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <HandlLogo size={36} />
              <span style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 22, color: 'white', letterSpacing: '-0.02em' }}>handl</span>
            </div>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', lineHeight: 1.7, marginBottom: 20, maxWidth: 220 }}>
              Verified artisans. Fast service. Pay after. Built for Lagos.
            </p>
            {/* Social Icons */}
            <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              {[
                { href: 'https://instagram.com/handl.ng', icon: <IconInstagram size={20} />, label: 'Instagram' },
                { href: 'https://facebook.com/handl.ng', icon: <IconFacebook size={20} />, label: 'Facebook' },
                { href: 'https://twitter.com/handl_ng', icon: <IconTwitterX size={20} />, label: 'Twitter/X' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  style={{ color: 'rgba(255,255,255,0.45)', transition: 'color 0.2s, transform 0.2s', display: 'flex' }}
                  onMouseEnter={e => { (e.currentTarget as HTMLAnchorElement).style.color = '#FF6A00'; (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(-2px)'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLAnchorElement).style.color = 'rgba(255,255,255,0.45)'; (e.currentTarget as HTMLAnchorElement).style.transform = 'translateY(0)'; }}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Services</div>
            {['Plumbing', 'Electrical', 'AC Repair', 'Cleaning', 'General Handyman'].map(s => (
              <a key={s} href={WA_LINK} target="_blank" rel="noopener noreferrer"
                style={{ display: 'block', fontSize: 14, color: 'rgba(255,255,255,0.5)', marginBottom: 10, textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'white')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.5)')}>
                {s}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Contact Us</div>
            <div style={{ marginBottom: 12 }}>
              <a href="tel:+2347033689434" style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 15, color: 'white', fontWeight: 600, textDecoration: 'none' }}>
                <IconPhone size={16} /> +234 703 368 9434
              </a>
            </div>
            <div style={{ marginBottom: 20 }}>
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: '#25D366', color: 'white', fontSize: 13, fontWeight: 700, padding: '8px 16px', borderRadius: 100, textDecoration: 'none' }}>
                <IconWhatsApp size={16} /> Chat on WhatsApp
              </a>
            </div>
            <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)', lineHeight: 1.6 }}>
              Lagos, Nigeria<br />Available 7 days a week
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.07)', paddingTop: 24, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>© {new Date().getFullYear()} Handl. All rights reserved.</div>
          <div style={{ fontSize: 13, color: 'rgba(255,255,255,0.3)' }}>Made with care in Lagos 🇳🇬</div>
        </div>
      </div>
    </footer>
  )
}

function MobileStickyBar() {
  return (
    <div className="mobile-sticky-bar">
      <div>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.6)' }}>Ready to help you now</div>
        <div style={{ fontSize: 14, fontWeight: 700, color: 'white' }}>+234 703 368 9434</div>
      </div>
      <BookNowBtn size="sm" />
    </div>
  )
}

function WhatsAppFloat() {
  return (
    <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="whatsapp-float" aria-label="Chat on WhatsApp">
      <IconWhatsApp size={26} color="white" />
    </a>
  )
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function HandlHome() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <HowItWorks />
        <ServicesSection />

        <WhyHandl />

        <PricingSection />
        <FeaturedArtisans />
        <ChatSection />
        <Testimonials />
        <FinalCTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      <MobileStickyBar />
    </>
  )
}
