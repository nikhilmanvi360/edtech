import { useAuthStore } from '../store/authStore'
import { Navigate } from 'react-router-dom'
import Analytics from '../sections/Analytics'
import ScorePredictor from '../sections/ScorePredictor'
import AnimatedSection from '../components/ui/AnimatedSection'

export default function Dashboard() {
    const { isAuthenticated, user } = useAuthStore()

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />
    }

    return (
        <main style={{ paddingTop: '80px' }}>
            <div className="container-max" style={{ marginBottom: '40px' }}>
                <AnimatedSection>
                    <div style={{ marginBottom: '48px' }}>
                        <span className="meta-text" style={{ display: 'block', marginBottom: '12px', textTransform: 'uppercase' }}>
                            User Dashboard
                        </span>
                        <h1 className="display-section">
                            WELCOME BACK,<br />
                            <span className="accent-word">{user?.name?.split(' ')[0]}</span>
                        </h1>
                        <p className="body-text" style={{ marginTop: '24px', maxWidth: '480px' }}>
                            Your academic snapshot is ready. Below you'll find your predicted performance
                            metrics and growth analytics for the current term.
                        </p>
                    </div>

                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
                        gap: '24px',
                        marginBottom: '80px'
                    }}>
                        {[
                            { label: 'Current Average', value: '84%', trend: '+2.4%' },
                            { label: 'Attendance', value: '92%', trend: 'Stable' },
                            { label: 'Quizzes Done', value: '18', trend: '+3 this week' },
                            { label: 'Prediction Accuracy', value: '91%', trend: 'Optimized' }
                        ].map((stat, i) => (
                            <div key={i} className="card-minimal" style={{ padding: '24px' }}>
                                <div className="meta-text" style={{ marginBottom: '8px', textTransform: 'uppercase' }}>{stat.label}</div>
                                <div style={{ fontSize: '32px', fontWeight: 300, letterSpacing: '-1px', color: 'var(--color-primary)' }}>{stat.value}</div>
                                <div className="meta-text" style={{ marginTop: '4px', color: stat.trend.includes('+') ? '#22c55e' : 'var(--color-muted)' }}>
                                    {stat.trend}
                                </div>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </div>

            <ScorePredictor />
            <Analytics />

            <div className="container-max section-padding" style={{ borderTop: '1px solid var(--color-border)' }}>
                <AnimatedSection>
                    <div style={{ textAlign: 'center' }}>
                        <h3 style={{ fontSize: '24px', fontWeight: 300, marginBottom: '24px' }}>READY TO STUDY?</h3>
                        <button className="btn-primary">Launch Smart Quiz →</button>
                    </div>
                </AnimatedSection>
            </div>
        </main>
    )
}
