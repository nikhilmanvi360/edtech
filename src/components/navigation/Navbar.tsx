import { NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../store/authStore'

const navItems = [
    { label: 'Home', to: '/' },
    { label: 'Students', to: '/#students' },
    { label: 'Teachers', to: '/#teachers' },
    { label: 'Analytics', to: '/#analytics' },
    { label: 'Contact', to: '/#contact' },
]

export default function Navbar() {
    const { isAuthenticated, user, logout } = useAuthStore()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/')
    }

    const scrollTo = (id: string) => {
        const el = document.getElementById(id)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
    }

    return (
        <nav
            style={{
                position: 'fixed',
                top: 0,
                left: 0,
                right: 0,
                zIndex: 100,
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(12px)',
                borderBottom: '1px solid var(--color-border)',
            }}
        >
            <div
                className="container-max"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    height: '64px',
                }}
            >
                {/* Logo */}
                <NavLink
                    to="/"
                    style={{
                        fontFamily: 'var(--font-sans)',
                        fontSize: '14px',
                        fontWeight: 600,
                        letterSpacing: '-0.02em',
                        color: 'var(--color-primary)',
                        textDecoration: 'none',
                    }}
                >
                    EDUPREDICT
                </NavLink>

                {/* Center links */}
                <div style={{ display: 'flex', gap: '36px', alignItems: 'center' }}>
                    {navItems.map((item) => (
                        <button
                            key={item.label}
                            onClick={() => {
                                if (item.to.startsWith('/#')) {
                                    scrollTo(item.to.slice(2))
                                } else {
                                    navigate(item.to)
                                }
                            }}
                            className="nav-link"
                            style={{
                                background: 'none',
                                border: 'none',
                                fontFamily: 'var(--font-sans)',
                            }}
                        >
                            {item.label}
                        </button>
                    ))}
                </div>

                {/* Right actions */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {isAuthenticated ? (
                        <>
                            <NavLink to="/dashboard" className="nav-link" style={{ fontSize: '13px' }}>
                                Dashboard
                            </NavLink>
                            <span style={{ fontSize: '13px', color: 'var(--color-muted)' }}>
                                {user?.name}
                            </span>
                            <button className="btn-outlined" onClick={handleLogout}>
                                Sign out
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login" className="nav-link" style={{ fontSize: '14px' }}>
                                Sign in
                            </NavLink>
                            <NavLink to="/login" className="btn-primary" style={{ padding: '8px 20px' }}>
                                Get started
                            </NavLink>
                        </>
                    )}
                </div>
            </div>
        </nav>
    )
}
