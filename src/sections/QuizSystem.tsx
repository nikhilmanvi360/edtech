import AnimatedSection from '../components/ui/AnimatedSection'
import { mockQuizzes } from '../lib/mockData'

const difficultyColor: Record<string, string> = {
    Easy: '#22c55e',
    Medium: 'var(--color-accent)',
    Hard: '#ef4444',
}

export default function QuizSystem() {
    return (
        <section
            id="quizzes"
            className="section-padding"
            style={{ borderTop: '1px solid var(--color-border)' }}
        >
            <div className="container-max">
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        04 — QUIZ SYSTEM
                    </span>
                </AnimatedSection>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 2fr',
                        gap: '80px',
                        alignItems: 'start',
                    }}
                >
                    {/* Left heading */}
                    <AnimatedSection delay={80}>
                        <h2 className="display-section">
                            SMART<br />
                            <span className="accent-word">QUIZZES</span>
                        </h2>
                        <p className="body-text" style={{ marginTop: '28px', fontSize: '14px', lineHeight: 1.8 }}>
                            Adaptive assessments powered by AI. Each quiz adjusts to your
                            knowledge level in real-time.
                        </p>
                    </AnimatedSection>

                    {/* Right: Quiz list */}
                    <AnimatedSection delay={150}>
                        <div>
                            {/* Header row */}
                            <div
                                style={{
                                    display: 'grid',
                                    gridTemplateColumns: '1fr auto auto auto',
                                    gap: '16px',
                                    padding: '0 0 12px',
                                    borderBottom: '1px solid var(--color-border)',
                                }}
                            >
                                {['Quiz', 'Questions', 'Duration', 'Level'].map(h => (
                                    <span key={h} className="meta-text" style={{ textTransform: 'uppercase' }}>{h}</span>
                                ))}
                            </div>

                            {mockQuizzes.map((quiz, i) => (
                                <AnimatedSection key={quiz.id} delay={i * 60}>
                                    <div
                                        style={{
                                            display: 'grid',
                                            gridTemplateColumns: '1fr auto auto auto',
                                            gap: '16px',
                                            padding: '20px 0',
                                            borderBottom: '1px solid var(--color-border)',
                                            alignItems: 'center',
                                            transition: 'background 200ms ease-out',
                                            borderRadius: '4px',
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.background = 'rgba(15,23,42,0.02)'
                                            e.currentTarget.style.paddingLeft = '8px'
                                            e.currentTarget.style.paddingRight = '8px'
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.background = ''
                                            e.currentTarget.style.paddingLeft = '0'
                                            e.currentTarget.style.paddingRight = '0'
                                        }}
                                    >
                                        <div>
                                            <div style={{ fontSize: '15px', fontWeight: 400, color: 'var(--color-primary)', marginBottom: '3px' }}>
                                                {quiz.title}
                                            </div>
                                            <div className="meta-text">{quiz.subject}</div>
                                        </div>
                                        <span className="meta-text">{quiz.questions}</span>
                                        <span className="meta-text">{quiz.duration}m</span>
                                        <span
                                            style={{
                                                fontSize: '11px',
                                                fontWeight: 500,
                                                color: difficultyColor[quiz.difficulty],
                                                letterSpacing: '0.05em',
                                            }}
                                        >
                                            {quiz.difficulty}
                                        </span>
                                    </div>
                                </AnimatedSection>
                            ))}

                            <div style={{ marginTop: '32px' }}>
                                <button className="btn-outlined" style={{ fontSize: '13px' }}>
                                    View all quizzes →
                                </button>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}
