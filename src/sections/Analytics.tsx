import { mockAnalytics } from '../lib/mockData'
import AnimatedSection from '../components/ui/AnimatedSection'
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
    CartesianGrid,
} from 'recharts'

interface TooltipPayload {
    value: number
    dataKey: string
    color: string
}

const CustomTooltip = ({
    active,
    payload,
    label,
}: {
    active?: boolean
    payload?: TooltipPayload[]
    label?: string
}) => {
    if (!active || !payload?.length) return null
    return (
        <div
            style={{
                background: '#fff',
                border: '1px solid var(--color-border)',
                borderRadius: '8px',
                padding: '12px 16px',
                fontSize: '12px',
                fontFamily: 'var(--font-sans)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.06)',
            }}
        >
            <div
                style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    letterSpacing: '0.08em',
                    textTransform: 'uppercase',
                    color: 'var(--color-muted)',
                    marginBottom: '8px',
                }}
            >
                {label}
            </div>
            {payload.map((p) => (
                <div
                    key={p.dataKey}
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        marginBottom: '4px',
                    }}
                >
                    <span
                        style={{
                            width: '8px',
                            height: '1.5px',
                            background: p.color,
                            display: 'inline-block',
                        }}
                    />
                    <span style={{ color: 'var(--color-muted)', textTransform: 'capitalize' }}>
                        {p.dataKey}
                    </span>
                    <span style={{ color: 'var(--color-primary)', fontWeight: 500, marginLeft: 'auto' }}>
                        {p.value}
                    </span>
                </div>
            ))}
        </div>
    )
}

export default function Analytics() {
    const avgScore = Math.round(
        mockAnalytics.reduce((a, b) => a + b.score, 0) / mockAnalytics.length
    )
    const avgAttendance = Math.round(
        mockAnalytics.reduce((a, b) => a + b.attendance, 0) / mockAnalytics.length
    )

    return (
        <section
            id="analytics"
            className="section-padding"
            style={{ borderTop: '1px solid var(--color-border)' }}
        >
            <div className="container-max">
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        06 — ANALYTICS
                    </span>
                </AnimatedSection>

                <div
                    style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-end',
                        marginBottom: '64px',
                    }}
                >
                    <AnimatedSection delay={80}>
                        <h2 className="display-section">
                            ACADEMIC<br />
                            <span className="accent-word">PROGRESS</span>
                        </h2>
                    </AnimatedSection>

                    <AnimatedSection delay={120}>
                        <div style={{ display: 'flex', gap: '32px', paddingBottom: '8px' }}>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.05em' }}>{avgScore}</div>
                                <div className="meta-text">Avg Score</div>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '28px', fontWeight: 300, letterSpacing: '-0.05em' }}>{avgAttendance}%</div>
                                <div className="meta-text">Attendance</div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>

                {/* Chart */}
                <AnimatedSection delay={200}>
                    <div style={{ width: '100%', height: '320px' }}>
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart
                                data={mockAnalytics}
                                margin={{ top: 0, right: 0, left: -24, bottom: 0 }}
                            >
                                <CartesianGrid
                                    horizontal
                                    vertical={false}
                                    stroke="var(--color-border)"
                                    strokeDasharray="0"
                                />
                                <XAxis
                                    dataKey="month"
                                    axisLine={false}
                                    tickLine={false}
                                    tick={{
                                        fontSize: 11,
                                        fontFamily: 'var(--font-sans)',
                                        fill: 'var(--color-muted)',
                                        fontWeight: 500,
                                    }}
                                />
                                <YAxis
                                    axisLine={false}
                                    tickLine={false}
                                    domain={[50, 100]}
                                    tick={{
                                        fontSize: 11,
                                        fontFamily: 'var(--font-sans)',
                                        fill: 'var(--color-muted)',
                                    }}
                                />
                                <Tooltip content={<CustomTooltip />} />
                                <Line
                                    type="monotone"
                                    dataKey="score"
                                    stroke="var(--color-primary)"
                                    strokeWidth={1.5}
                                    dot={{ r: 3, fill: 'var(--color-primary)', strokeWidth: 0 }}
                                    activeDot={{ r: 5, fill: 'var(--color-primary)', strokeWidth: 0 }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="predicted"
                                    stroke="var(--color-accent)"
                                    strokeWidth={1.5}
                                    strokeDasharray="4 3"
                                    dot={{ r: 3, fill: 'var(--color-accent)', strokeWidth: 0 }}
                                    activeDot={{ r: 5 }}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>

                    {/* Legend */}
                    <div
                        style={{
                            display: 'flex',
                            gap: '28px',
                            marginTop: '24px',
                            paddingTop: '24px',
                            borderTop: '1px solid var(--color-border)',
                        }}
                    >
                        {[
                            { label: 'Actual Score', color: 'var(--color-primary)', dashed: false },
                            { label: 'Predicted Score', color: 'var(--color-accent)', dashed: true },
                        ].map(item => (
                            <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <div
                                    style={{
                                        width: '20px',
                                        height: '1.5px',
                                        background: item.dashed ? 'transparent' : item.color,
                                        borderTop: item.dashed ? `1.5px dashed ${item.color}` : 'none',
                                    } as React.CSSProperties}
                                />
                                <span className="meta-text">{item.label}</span>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
