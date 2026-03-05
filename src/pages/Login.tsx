import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'
import api from '../lib/axios'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const { login } = useAuthStore()
    const navigate = useNavigate()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        if (!email || !password) return
        setLoading(true)
        setError(null)

        try {
            // 1. Login to get tokens
            const formData = new FormData()
            formData.append('username', email)
            formData.append('password', password)

            const loginRes = await api.post('/auth/login', formData, {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            })

            const { access_token, refresh_token } = loginRes.data

            // 2. Get current user profile
            const userRes = await api.get('/auth/me', {
                headers: { 'Authorization': `Bearer ${access_token}` }
            })

            login(userRes.data, access_token, refresh_token)
            navigate('/dashboard')
        } catch (err: unknown) {
            console.error('Login failed:', err)
            const msg = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail
            setError(msg || 'Authentication failed. Please check your credentials.')
        } finally {
            setLoading(false)
        }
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
                    {/* Email */}
                    <div style={{ marginBottom: '24px' }}>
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

                    {/* Password */}
                    <div style={{ marginBottom: '32px' }}>
                        <label
                            className="meta-text"
                            style={{ display: 'block', marginBottom: '10px', textTransform: 'uppercase' }}
                        >
                            Password
                        </label>
                        <input
                            type="password"
                            value={password}
                            onChange={e => setPassword(e.target.value)}
                            placeholder="••••••••"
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

                    {error && (
                        <div style={{
                            marginBottom: '24px',
                            padding: '12px',
                            background: 'rgba(239, 68, 68, 0.05)',
                            border: '1px solid rgba(239, 68, 68, 0.2)',
                            borderRadius: '8px',
                            color: '#ef4444',
                            fontSize: '13px'
                        }}>
                            {error}
                        </div>
                    )}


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
