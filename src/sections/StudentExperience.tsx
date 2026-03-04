import AnimatedSection from '../components/ui/AnimatedSection'

const cards = [
    {
        index: '01',
        title: 'Study Planner',
        desc: 'AI-generated weekly study schedules that adapt to your learning pace, exam timeline, and performance trends.',
        tag: 'Productivity',
    },
    {
        index: '02',
        title: 'Score Predictor',
        desc: 'Machine-learning model trained on historical performance data. Know your estimated exam score before the test.',
        tag: 'AI / ML',
    },
    {
        index: '03',
        title: 'Progress Analytics',
        desc: 'Deep-dive charts and insights on your academic trajectory across subjects, attendance, and consistency.',
        tag: 'Insights',
    },
]

export default function StudentExperience() {
    return (
        <section id="students" className="section-padding">
            <div className="container-max">
                {/* Section label */}
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        02 — STUDENT EXPERIENCE
                    </span>
                </AnimatedSection>

                {/* Large heading */}
                <AnimatedSection delay={80}>
                    <h2 className="display-section" style={{ marginBottom: '80px' }}>
                        STUDENT<br />
                        EXPERIENCE
                    </h2>
                </AnimatedSection>

                {/* Cards */}
                <div
                    style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '20px',
                        marginTop: '0',
                    }}
                >
                    {cards.map((card, i) => (
                        <AnimatedSection key={card.index} delay={i * 100}>
                            <div className="card-minimal" style={{ height: '100%' }}>
                                <div
                                    style={{
                                        display: 'flex',
                                        justifyContent: 'space-between',
                                        alignItems: 'flex-start',
                                        marginBottom: '28px',
                                    }}
                                >
                                    <span
                                        style={{
                                            fontSize: '11px',
                                            fontWeight: 600,
                                            letterSpacing: '0.1em',
                                            color: 'var(--color-muted)',
                                            textTransform: 'uppercase',
                                        }}
                                    >
                                        {card.index}
                                    </span>
                                    <span
                                        style={{
                                            fontSize: '11px',
                                            fontWeight: 500,
                                            color: 'var(--color-accent)',
                                            letterSpacing: '0.06em',
                                            textTransform: 'uppercase',
                                            border: '1px solid rgba(249,115,22,0.3)',
                                            padding: '3px 10px',
                                            borderRadius: '100px',
                                        }}
                                    >
                                        {card.tag}
                                    </span>
                                </div>
                                <h3
                                    style={{
                                        fontSize: '22px',
                                        fontWeight: 300,
                                        letterSpacing: '-0.03em',
                                        color: 'var(--color-primary)',
                                        marginBottom: '16px',
                                        lineHeight: 1.2,
                                    }}
                                >
                                    {card.title}
                                </h3>
                                <p className="body-text" style={{ fontSize: '14px', lineHeight: '1.75' }}>
                                    {card.desc}
                                </p>
                            </div>
                        </AnimatedSection>
                    ))}
                </div>
            </div>
        </section>
    )
}
