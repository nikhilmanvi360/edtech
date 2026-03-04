import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore, type Role } from '../store/authStore'

const roles: { value: Role; label: string; desc: string }[] = [
    { value: 'student', label: 'Student', desc: 'Predictor, quizzes, personal analytics' },
    { value: 'teacher', label: 'Teacher', desc: 'Class roster, insights, alerts' },
    { value: 'admin', label: 'Admin', desc: 'Full platform access, reports' },
]

export default function Login() {
    const [email, setEmail] = useState('')
    const [name, setName] = useState('')
    const [selectedRole, setSelectedRole] = useState<Role>('student')
    const [loading, setLoading] = useState(false)
    const { login } = useAuthStore()
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email || !name) return
        setLoading(true)
        await new Promise(r => setTimeout(r, 800))
        login({
            id: Date.now().toString(),
            name,
            email,
            role: selectedRole,
        })
        setLoading(false)
        navigate('/dashboard')
    }

    return (
        <div
            style={{
                minHeight: '100vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '40px',
                background: '#ffffff',
            }}
        >
            {/* Back */}
            <button
                onClick={() => navigate('/')}
                style={{
                    position: 'fixed',
                    top: '28px',
                    left: '40px',
                    background: 'none',
                    border: 'none',
                    fontFamily: 'var(--font-sans)',
                    fontSize: '14px',
                    color: 'var(--color-muted)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    transition: 'color 200ms',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--color-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--color-muted)')}
            >
                ← Back
            </button>

            <div style={{ width: '100%', maxWidth: '480px' }}>
                {/* Logo */}
                <div style={{ marginBottom: '48px' }}>
                    <div
                        style={{
                            fontSize: '13px',
                            fontWeight: 600,
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            color: 'var(--color-muted)',
                            marginBottom: '8px',
                        }}
                    >
                        EDUPREDICT
                    </div>
                    <h1
                        style={{
                            fontSize: 'clamp(36px, 5vw, 56px)',
                            fontWeight: 300,
                            letterSpacing: '-2px',
                            lineHeight: 1,
                            color: 'var(--color-primary)',
                            textTransform: 'uppercase',
                        }}
                    >
                        SIGN IN
                    </h1>
                    <p className="body-text" style={{ fontSize: '14px', marginTop: '16px' }}>
                        Enter your details to access the platform.
                    </p>
                </div>

                <form onSubmit={handleSubmit}>
                    {/* Name */}
                    <div style={{ marginBottom: '24px' }}>
                        <label
                            className="meta-text"
                            style={{ display: 'block', marginBottom: '10px', textTransform: 'uppercase' }}
                        >
                            Full Name
                        </label>
                        <input
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Nikhil Kumar"
                            required
                            style={{
                                width: '100%',
                                padding: '14px 0',
                                border: 'none',
                                borderBottom: '1px solid var(--color-border)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '15px',
                                color: 'var(--color-primary)',
                                background: 'transparent',
                                outline: 'none',
                                transition: 'border-color 200ms',
                            }}
                            onFocus={e => (e.target.style.borderColor = 'var(--color-primary)')}
                            onBlur={e => (e.target.style.borderColor = 'var(--color-border)')}
                        />
                    </div>

                    {/* Email */}
                    <div style={{ marginBottom: '32px' }}>
                        <label
                            className="meta-text"
                            style={{ display: 'block', marginBottom: '10px', textTransform: 'uppercase' }}
                        >
                            Email Address
                        </label>
                        <input
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="nikhil@school.edu"
                            required
                            style={{
                                width: '100%',
                                padding: '14px 0',
                                border: 'none',
                                borderBottom: '1px solid var(--color-border)',
                                fontFamily: 'var(--font-sans)',
                                fontSize: '15px',
                                color: 'var(--color-primary)',
                                background: 'transparent',
                                outline: 'none',
                                transition: 'border-color 200ms',
                            }}
                            onFocus={e => (e.target.style.borderColor = 'var(--color-primary)')}
                            onBlur={e => (e.target.style.borderColor = 'var(--color-border)')}
                        />
                    </div>

                    {/* Role selection */}
                    <div style={{ marginBottom: '40px' }}>
                        <label
                            className="meta-text"
                            style={{ display: 'block', marginBottom: '16px', textTransform: 'uppercase' }}
                        >
                            Access Role
                        </label>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                            {roles.map(r => (
                                <div
                                    key={r.value}
                                    onClick={() => setSelectedRole(r.value)}
                                    style={{
                                        padding: '16px 20px',
                                        border: selectedRole === r.value
                                            ? '1.5px solid var(--color-primary)'
                                            : '1px solid var(--color-border)',
                                        borderRadius: '10px',
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        transition: 'all 200ms ease-out',
                                        background: selectedRole === r.value ? 'rgba(15,23,42,0.02)' : 'transparent',
                                    }}
                                >
                                    <div>
                                        <div style={{ fontSize: '14px', fontWeight: 500, color: 'var(--color-primary)', marginBottom: '2px' }}>
                                            {r.label}
                                        </div>
                                        <div className="meta-text">{r.desc}</div>
                                    </div>
                                    <div
                                        style={{
                                            width: '16px',
                                            height: '16px',
                                            borderRadius: '50%',
                                            border: selectedRole === r.value ? '4px solid var(--color-primary)' : '1.5px solid var(--color-border)',
                                            transition: 'all 200ms ease-out',
                                            flexShrink: 0,
                                        }}
                                    />
                                </div>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="btn-primary"
                        style={{ width: '100%', justifyContent: 'center', padding: '16px', opacity: loading ? 0.6 : 1 }}
                    >
                        {loading ? 'Signing in...' : 'Enter Platform →'}
                    </button>
                </form>
            </div>
        </div>
    )
}
