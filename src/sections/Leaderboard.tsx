import { useLeaderboard } from '../hooks/useLeaderboard'
import AnimatedSection from '../components/ui/AnimatedSection'

export default function Leaderboard() {
    const { data: entries, isLoading, error } = useLeaderboard()

    return (
        <section id="leaderboard" className="section-padding" style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="container-max">
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        07 — GLOBAL LEADERBOARD
                    </span>
                </AnimatedSection>

                <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-end',
                    marginBottom: '64px'
                }}>
                    <AnimatedSection delay={80}>
                        <h2 className="display-section">
                            TOP<br />
                            <span className="accent-word">PERFORMERS</span>
                        </h2>
                    </AnimatedSection>
                </div>

                <AnimatedSection delay={160}>
                    {isLoading ? (
                        <div className="meta-text">Loading leaderboard...</div>
                    ) : error ? (
                        <div className="meta-text" style={{ color: '#ef4444' }}>Failed to load leaderboard</div>
                    ) : (
                        <div className="card-minimal">
                            <table className="minimal-table">
                                <thead>
                                    <tr>
                                        <th style={{ width: '80px' }}>Rank</th>
                                        <th>Student</th>
                                        <th style={{ textAlign: 'right' }}>Avg Score</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {entries?.map((entry, i) => (
                                        <tr key={entry.name}>
                                            <td style={{ fontWeight: 600, color: i < 3 ? 'var(--color-accent)' : 'var(--color-muted)' }}>
                                                {String(i + 1).padStart(2, '0')}
                                            </td>
                                            <td>
                                                <span style={{ fontSize: '15px', color: 'var(--color-primary)' }}>{entry.name}</span>
                                            </td>
                                            <td style={{ textAlign: 'right', fontWeight: 500, fontSize: '16px' }}>
                                                {entry.score}%
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </AnimatedSection>
            </div>
        </section>
    )
}
