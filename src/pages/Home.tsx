import Hero from '../sections/Hero'
import StudentExperience from '../sections/StudentExperience'
import ScorePredictor from '../sections/ScorePredictor'
import QuizSystem from '../sections/QuizSystem'
import TeacherInsights from '../sections/TeacherInsights'
import Analytics from '../sections/Analytics'
import Leaderboard from '../sections/Leaderboard'
import StudyPlanner from '../sections/StudyPlanner'
import Reports from '../sections/Reports'

export default function Home() {
    return (
        <main>
            <Hero />
            <StudentExperience />
            <ScorePredictor />
            <QuizSystem />
            <Leaderboard />
            <TeacherInsights />
            <Analytics />
            <StudyPlanner />
            <Reports />

            {/* Footer */}
            <footer
                id="contact"
                style={{
                    borderTop: '1px solid var(--color-border)',
                    padding: '60px 0',
                }}
            >
                <div className="container-max">
                    <div
                        style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'flex-end',
                        }}
                    >
                        <div>
                            <div
                                style={{
                                    fontSize: 'clamp(32px, 4vw, 56px)',
                                    fontWeight: 300,
                                    letterSpacing: '-2px',
                                    textTransform: 'uppercase',
                                    marginBottom: '16px',
                                    color: 'var(--color-primary)',
                                }}
                            >
                                EDUPREDICT™
                            </div>
                            <p className="body-text" style={{ fontSize: '14px', maxWidth: '360px' }}>
                                AI-powered academic intelligence for the modern classroom.
                                Built for students who want to own their future.
                            </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                            <div className="meta-text" style={{ marginBottom: '8px' }}>
                                contact@edupredict.ai
                            </div>
                            <div className="meta-text">© 2026 EduPredict Inc.</div>
                        </div>
                    </div>
                </div>
            </footer>
        </main>
    )
}
