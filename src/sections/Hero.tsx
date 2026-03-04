import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'


export default function Hero() {
    const navigate = useNavigate()
    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        const t = setTimeout(() => setMounted(true), 80)
        return () => clearTimeout(t)
    }, [])

    const scrollDown = () => {
        window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })
    }

    return (
        <section
            className="grid-bg"
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                paddingTop: '64px',
                position: 'relative',
                overflow: 'hidden',
            }}
        >
            {/* Top bar */}
            <div
                className="container-max"
                style={{
                    position: 'absolute',
                    top: '80px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                }}
            >
                <button
                    className="btn-outlined"
                    style={{ fontSize: '12px', padding: '6px 16px' }}
                >
                    <span className="status-dot" style={{ background: 'var(--color-primary)' }} />
                    Collaboration on
                </button>
            </div>

            {/* Main hero text */}
            <div className="container-max" style={{ width: '100%' }}>
                <div
                    style={{
                        opacity: mounted ? 1 : 0,
                        transform: mounted ? 'translateY(0)' : 'translateY(24px)',
                        transition: 'opacity 700ms ease-out, transform 700ms ease-out',
                    }}
                >
                    {/* Large heading block */}
                    <div className="display-hero" style={{ marginBottom: '0' }}>
                        <div
                            style={{
                                opacity: mounted ? 1 : 0,
                                transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                                transition: 'opacity 600ms ease-out 100ms, transform 600ms ease-out 100ms',
                            }}
                        >
                            EDUPREDICT
                        </div>
                        <div
                            style={{
                                opacity: mounted ? 1 : 0,
                                transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                                transition: 'opacity 600ms ease-out 250ms, transform 600ms ease-out 250ms',
                                display: 'flex',
                                alignItems: 'baseline',
                                gap: '20px',
                                flexWrap: 'wrap',
                            }}
                        >
                            <span className="accent-word">SMART</span>
                            <span>LEARNING</span>
                        </div>
                        <div
                            style={{
                                opacity: mounted ? 1 : 0,
                                transform: mounted ? 'translateY(0)' : 'translateY(16px)',
                                transition: 'opacity 600ms ease-out 400ms, transform 600ms ease-out 400ms',
                            }}
                        >
                            PLATFORM
                        </div>
                    </div>

                    {/* Separator */}
                    <div style={{ margin: '48px 0 0', maxWidth: '560px' }}>
                        <hr className="divider" style={{ marginBottom: '32px' }} />
                        <p
                            className="body-text"
                            style={{
                                fontSize: '17px',
                                lineHeight: '1.7',
                                opacity: mounted ? 1 : 0,
                                transform: mounted ? 'translateY(0)' : 'translateY(12px)',
                                transition: 'opacity 600ms ease-out 550ms, transform 600ms ease-out 550ms',
                            }}
                        >
                            AI-powered study prediction and academic performance insights
                            for modern classrooms. Know your score before exam day.
                        </p>
                    </div>

                    {/* CTAs */}
                    <div
                        style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '24px',
                            marginTop: '40px',
                            opacity: mounted ? 1 : 0,
                            transform: mounted ? 'translateY(0)' : 'translateY(12px)',
                            transition: 'opacity 600ms ease-out 700ms, transform 600ms ease-out 700ms',
                        }}
                    >
                        <button
                            className="btn-primary"
                            onClick={() => navigate('/login')}
                            style={{ fontSize: '14px', padding: '14px 32px' }}
                        >
                            Enter Platform
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M2.5 7H11.5M11.5 7L8 3.5M11.5 7L8 10.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                        <button
                            onClick={scrollDown}
                            style={{
                                background: 'none',
                                border: 'none',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '13px',
                                color: 'var(--color-muted)',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '6px',
                                transition: 'color 200ms ease-out',
                            }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-primary)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
                        >
                            Or scroll down ↓
                        </button>
                    </div>
                </div>
            </div>

            {/* Bottom index line */}
            <div
                className="container-max"
                style={{
                    position: 'absolute',
                    bottom: '32px',
                    left: '50%',
                    transform: 'translateX(-50%)',
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                }}
            >
                <span className="meta-text">01 — HERO</span>
                <span className="meta-text">EDUPREDICT™ 2026</span>
            </div>
        </section>
    )
}
