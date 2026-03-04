import { useState } from 'react'
import AnimatedSection from '../components/ui/AnimatedSection'
import { predictScore } from '../lib/mockData'

const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'English', 'History']

export default function ScorePredictor() {
    const [studyHours, setStudyHours] = useState(4)
    const [attendance, setAttendance] = useState(80)
    const [subject, setSubject] = useState('Mathematics')
    const [score, setScore] = useState<number | null>(null)
    const [loading, setLoading] = useState(false)
    const [key, setKey] = useState(0)

    const handlePredict = async () => {
        setLoading(true)
        setScore(null)
        const result = await predictScore(studyHours, attendance, subject)
        setScore(result)
        setKey(k => k + 1)
        setLoading(false)
    }

    const scoreColor = score !== null
        ? score >= 80 ? '#22c55e'
            : score >= 60 ? 'var(--color-accent)'
                : '#ef4444'
        : 'var(--color-primary)'

    return (
        <section
            id="predictor"
            className="section-padding"
            style={{ borderTop: '1px solid var(--color-border)' }}
        >
            <div className="container-max">
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        03 — AI PREDICTION
                    </span>
                </AnimatedSection>

                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: '1fr 1fr',
                        gap: '80px',
                        alignItems: 'start',
                    }}
                >
                    {/* Left: Large Typography */}
                    <AnimatedSection delay={80}>
                        <h2 className="display-section">
                            PREDICT<br />
                            YOUR<br />
                            <span className="accent-word">FUTURE</span>
                        </h2>
                        <p className="body-text" style={{ marginTop: '32px', maxWidth: '360px', fontSize: '15px' }}>
                            Enter your weekly study hours and attendance rate — our ML model
                            predicts your exam score with 91% accuracy.
                        </p>

                        <div
                            style={{
                                marginTop: '40px',
                                padding: '24px 0',
                                borderTop: '1px solid var(--color-border)',
                                display: 'flex',
                                gap: '40px',
                            }}
                        >
                            {[['91%', 'Model Accuracy'], ['12K+', 'Students Predicted'], ['8', 'Subjects']].map(([val, lbl]) => (
                                <div key={lbl}>
                                    <div style={{ fontSize: '24px', fontWeight: 300, letterSpacing: '-0.04em', color: 'var(--color-primary)' }}>
                                        {val}
                                    </div>
                                    <div className="meta-text" style={{ marginTop: '4px' }}>{lbl}</div>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>

                    {/* Right: Interactive predictor */}
                    <AnimatedSection delay={200}>
                        <div style={{ paddingTop: '8px' }}>

                            {/* Subject */}
                            <div style={{ marginBottom: '36px' }}>
                                <label className="meta-text" style={{ display: 'block', marginBottom: '14px', textTransform: 'uppercase' }}>
                                    Subject
                                </label>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                                    {subjects.map(s => (
                                        <button
                                            key={s}
                                            onClick={() => setSubject(s)}
                                            style={{
                                                padding: '6px 16px',
                                                borderRadius: '100px',
                                                border: subject === s ? '1.5px solid var(--color-primary)' : '1px solid var(--color-border)',
                                                background: subject === s ? 'var(--color-primary)' : 'transparent',
                                                color: subject === s ? '#fff' : 'var(--color-muted)',
                                                fontSize: '13px',
                                                fontFamily: 'var(--font-sans)',
                                                fontWeight: 400,
                                                transition: 'all 200ms ease-out',
                                            }}
                                        >
                                            {s}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Study hours */}
                            <div style={{ marginBottom: '36px' }}>
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '14px',
                                    }}
                                >
                                    <label className="meta-text" style={{ textTransform: 'uppercase' }}>
                                        Study Hours / Day
                                    </label>
                                    <span
                                        style={{
                                            fontSize: '22px',
                                            fontWeight: 300,
                                            letterSpacing: '-0.04em',
                                            color: 'var(--color-primary)',
                                        }}
                                    >
                                        {studyHours}h
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    className="minimal-slider"
                                    min={0}
                                    max={12}
                                    step={0.5}
                                    value={studyHours}
                                    onChange={e => setStudyHours(Number(e.target.value))}
                                />
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        marginTop: '8px',
                                    }}
                                >
                                    <span className="meta-text">0h</span>
                                    <span className="meta-text">12h</span>
                                </div>
                            </div>

                            {/* Attendance */}
                            <div style={{ marginBottom: '40px' }}>
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'center',
                                        marginBottom: '14px',
                                    }}
                                >
                                    <label className="meta-text" style={{ textTransform: 'uppercase' }}>
                                        Attendance Rate
                                    </label>
                                    <span
                                        style={{
                                            fontSize: '22px',
                                            fontWeight: 300,
                                            letterSpacing: '-0.04em',
                                            color: 'var(--color-primary)',
                                        }}
                                    >
                                        {attendance}%
                                    </span>
                                </div>
                                <input
                                    type="range"
                                    className="minimal-slider"
                                    min={0}
                                    max={100}
                                    step={1}
                                    value={attendance}
                                    onChange={e => setAttendance(Number(e.target.value))}
                                />
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        marginTop: '8px',
                                    }}
                                >
                                    <span className="meta-text">0%</span>
                                    <span className="meta-text">100%</span>
                                </div>
                            </div>

                            {/* Predict button */}
                            <button
                                className="btn-primary"
                                onClick={handlePredict}
                                disabled={loading}
                                style={{ width: '100%', justifyContent: 'center', padding: '16px', opacity: loading ? 0.6 : 1 }}
                            >
                                {loading ? (
                                    <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                        <span
                                            style={{
                                                width: '14px',
                                                height: '14px',
                                                border: '1.5px solid rgba(255,255,255,0.4)',
                                                borderTopColor: '#fff',
                                                borderRadius: '50%',
                                                display: 'inline-block',
                                                animation: 'spin 0.7s linear infinite',
                                            }}
                                        />
                                        Predicting...
                                    </span>
                                ) : (
                                    'Predict Score →'
                                )}
                            </button>

                            {/* Result */}
                            {score !== null && (
                                <div
                                    key={key}
                                    className="score-animate"
                                    style={{
                                        marginTop: '32px',
                                        paddingTop: '32px',
                                        borderTop: '1px solid var(--color-border)',
                                        textAlign: 'center',
                                    }}
                                >
                                    <div className="meta-text" style={{ marginBottom: '12px', textTransform: 'uppercase' }}>
                                        Predicted Score
                                    </div>
                                    <div
                                        style={{
                                            fontSize: 'clamp(64px, 8vw, 96px)',
                                            fontWeight: 300,
                                            letterSpacing: '-4px',
                                            color: scoreColor,
                                            lineHeight: 1,
                                        }}
                                    >
                                        {score}
                                        <span style={{ fontSize: '0.4em', letterSpacing: '-1px', color: 'var(--color-muted)' }}>/100</span>
                                    </div>
                                    <p className="meta-text" style={{ marginTop: '16px' }}>
                                        {score >= 80
                                            ? '🟢 Excellent trajectory — keep it up'
                                            : score >= 60
                                                ? '🟡 Good — increase study hours for higher score'
                                                : '🔴 At risk — immediate intervention recommended'}
                                    </p>
                                </div>
                            )}
                        </div>
                    </AnimatedSection>
                </div>
            </div>

            <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
        </section>
    )
}
