import AnimatedSection from '../components/ui/AnimatedSection'
import { mockStudents } from '../lib/mockData'

const riskColor: Record<string, string> = {
    Low: '#22c55e',
    Medium: 'var(--color-accent)',
    High: '#ef4444',
}

export default function TeacherInsights() {
    return (
        <section
            id="teachers"
            className="section-padding"
            style={{ borderTop: '1px solid var(--color-border)' }}
        >
            <div className="container-max">
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        05 — TEACHER INTELLIGENCE
                    </span>
                </AnimatedSection>

                <AnimatedSection delay={80}>
                    <h2 className="display-section" style={{ marginBottom: '24px' }}>
                        TEACHER<br />
                        <span className="accent-word">INSIGHTS</span>
                    </h2>
                    <p className="body-text" style={{ maxWidth: '520px', marginBottom: '64px', fontSize: '15px' }}>
                        A clear view of every student — performance scores, attendance patterns,
                        and AI-calculated risk levels. Act before it's too late.
                    </p>
                </AnimatedSection>

                <AnimatedSection delay={160}>
                    <table className="minimal-table">
                        <thead>
                            <tr>
                                <th>Student</th>
                                <th>Grade</th>
                                <th>Avg Score</th>
                                <th>Attendance</th>
                                <th>Risk Level</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {mockStudents.map((s) => (
                                <tr key={s.id}>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                                            <div
                                                style={{
                                                    width: '32px',
                                                    height: '32px',
                                                    borderRadius: '50%',
                                                    background: 'var(--color-border)',
                                                    display: 'flex',
                                                    alignItems: 'center',
                                                    justifyContent: 'center',
                                                    fontSize: '12px',
                                                    fontWeight: 600,
                                                    color: 'var(--color-muted)',
                                                    flexShrink: 0,
                                                }}
                                            >
                                                {s.name.split(' ').map(w => w[0]).join('')}
                                            </div>
                                            <span style={{ fontSize: '14px', color: 'var(--color-primary)' }}>{s.name}</span>
                                        </div>
                                    </td>
                                    <td style={{ color: 'var(--color-muted)', fontSize: '14px' }}>{s.grade}</td>
                                    <td>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                            <div
                                                style={{
                                                    width: '60px',
                                                    height: '2px',
                                                    background: 'var(--color-border)',
                                                    borderRadius: '1px',
                                                    overflow: 'hidden',
                                                }}
                                            >
                                                <div
                                                    style={{
                                                        width: `${s.score}%`,
                                                        height: '100%',
                                                        background: s.score >= 80 ? '#22c55e' : s.score >= 60 ? 'var(--color-accent)' : '#ef4444',
                                                        transition: 'width 600ms ease-out',
                                                    }}
                                                />
                                            </div>
                                            <span style={{ fontSize: '14px', fontWeight: 500 }}>{s.score}</span>
                                        </div>
                                    </td>
                                    <td style={{ fontSize: '14px' }}>{s.attendance}%</td>
                                    <td>
                                        <span
                                            style={{
                                                fontSize: '11px',
                                                fontWeight: 500,
                                                color: riskColor[s.risk],
                                                letterSpacing: '0.06em',
                                                textTransform: 'uppercase',
                                                display: 'flex',
                                                alignItems: 'center',
                                                gap: '6px',
                                            }}
                                        >
                                            <span
                                                style={{
                                                    width: '5px',
                                                    height: '5px',
                                                    borderRadius: '50%',
                                                    background: riskColor[s.risk],
                                                    display: 'inline-block',
                                                }}
                                            />
                                            {s.risk}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="btn-outlined"
                                            style={{ fontSize: '11px', padding: '4px 12px' }}
                                        >
                                            View
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </AnimatedSection>

                <AnimatedSection delay={300}>
                    <div
                        style={{
                            display: 'flex',
                            gap: '40px',
                            marginTop: '56px',
                            paddingTop: '32px',
                            borderTop: '1px solid var(--color-border)',
                        }}
                    >
                        {[
                            ['7', 'Students Monitored'],
                            ['3', 'At Risk (High)'],
                            ['85.3', 'Avg Class Score'],
                        ].map(([val, lbl]) => (
                            <div key={lbl}>
                                <div style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.05em' }}>{val}</div>
                                <div className="meta-text" style={{ marginTop: '4px' }}>{lbl}</div>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
