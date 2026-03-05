import { useState } from 'react'
import { usePlanner } from '../hooks/usePlanner'
import AnimatedSection from '../components/ui/AnimatedSection'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'

export default function StudyPlanner() {
    const { summary, logHours } = usePlanner()
    const [hours, setHours] = useState('')
    const [subject, setSubject] = useState('')

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        if (!hours) return
        logHours.mutate({
            hours: parseFloat(hours),
            subject_tag: subject || undefined,
            date: new Date().toISOString().split('T')[0]
        })
        setHours('')
        setSubject('')
    }

    const data = summary.data?.weekly_history.map(h => ({
        ...h,
        date: new Date(h.date).toLocaleDateString('en-US', { weekday: 'short' })
    }))

    return (
        <section id="planner" className="section-padding" style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="container-max">
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        08 — STUDY INTELLIGENCE
                    </span>
                </AnimatedSection>

                <div className="grid-2" style={{ gap: '80px' }}>
                    <AnimatedSection delay={80}>
                        <h2 className="display-section" style={{ marginBottom: '32px' }}>
                            STUDY<br />
                            <span className="accent-word">PLANNER</span>
                        </h2>
                        <p className="body-text" style={{ maxWidth: '440px', marginBottom: '48px' }}>
                            Log your daily study hours to track progress and maintain your streak.
                            AI Analyzes your patterns to optimize your exam preparation.
                        </p>

                        <div className="card-minimal" style={{ padding: '32px' }}>
                            <div style={{ display: 'flex', gap: '48px', marginBottom: '40px' }}>
                                <div>
                                    <div style={{ fontSize: '32px', fontWeight: 300 }}>{summary.data?.current_streak || 0}</div>
                                    <div className="meta-text">Day Streak</div>
                                </div>
                                <div>
                                    <div style={{ fontSize: '32px', fontWeight: 300 }}>{summary.data?.total_hours_last_7_days || 0}h</div>
                                    <div className="meta-text">This Week</div>
                                </div>
                            </div>

                            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                <div>
                                    <label className="meta-text" style={{ display: 'block', marginBottom: '8px' }}>Hours Studied</label>
                                    <input
                                        type="number"
                                        step="0.5"
                                        value={hours}
                                        onChange={e => setHours(e.target.value)}
                                        placeholder="e.g. 4.5"
                                        style={{ width: '100%', padding: '12px 0', border: 'none', borderBottom: '1px solid var(--color-border)', outline: 'none', background: 'transparent' }}
                                    />
                                </div>
                                <div>
                                    <label className="meta-text" style={{ display: 'block', marginBottom: '8px' }}>Subject (Optional)</label>
                                    <input
                                        type="text"
                                        value={subject}
                                        onChange={e => setSubject(e.target.value)}
                                        placeholder="Mathematics"
                                        style={{ width: '100%', padding: '12px 0', border: 'none', borderBottom: '1px solid var(--color-border)', outline: 'none', background: 'transparent' }}
                                    />
                                </div>
                                <button className="btn-primary" type="submit" disabled={logHours.isPending} style={{ marginTop: '12px' }}>
                                    {logHours.isPending ? 'Logging...' : 'Log Hours →'}
                                </button>
                            </form>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={160}>
                        <div style={{ height: '400px', padding: '32px', border: '1px solid var(--color-border)', borderRadius: '2px' }}>
                            <div className="meta-text" style={{ marginBottom: '32px' }}>7-DAY ACTIVITY</div>
                            <ResponsiveContainer width="100%" height="80%">
                                <LineChart data={data}>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="var(--color-border)" />
                                    <XAxis
                                        dataKey="date"
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
                                    />
                                    <YAxis
                                        axisLine={false}
                                        tickLine={false}
                                        tick={{ fontSize: 11, fill: 'var(--color-muted)' }}
                                    />
                                    <Tooltip
                                        contentStyle={{ background: '#fff', border: '1px solid var(--color-border)', borderRadius: '0', fontSize: '12px' }}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="hours"
                                        stroke="var(--color-accent)"
                                        strokeWidth={2}
                                        dot={{ r: 4, fill: 'var(--color-accent)' }}
                                        activeDot={{ r: 6 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}
