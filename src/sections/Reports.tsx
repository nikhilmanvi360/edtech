import { useState } from 'react'
import { useAuthStore } from '../store/authStore'
import AnimatedSection from '../components/ui/AnimatedSection'
import api from '../lib/axios'

export default function Reports() {
    const { user } = useAuthStore()
    const [loading, setLoading] = useState<'csv' | 'pdf' | null>(null)
    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    const downloadFile = async (type: 'csv' | 'pdf') => {
        setLoading(type)
        setError(null)
        setSuccess(null)
        try {
            const response = await api.get(`/reports/export/${type}`, {
                responseType: 'blob'
            })
            const mimeType = type === 'csv' ? 'text/csv' : 'application/pdf'
            const blob = new Blob([response.data], { type: mimeType })
            const url = URL.createObjectURL(blob)
            const a = document.createElement('a')
            a.href = url
            a.download = `edupredict-report.${type}`
            a.click()
            URL.revokeObjectURL(url)
            setSuccess(`${type.toUpperCase()} report downloaded successfully.`)
        } catch (e: unknown) {
            const msg = (e as { response?: { data?: { detail?: string } } })?.response?.data?.detail
            setError(msg || 'Failed to generate report. Ensure you are logged in as Teacher or Admin.')
        } finally {
            setLoading(null)
        }
    }

    const isTeacherOrAdmin = user?.role === 'teacher' || user?.role === 'admin'

    return (
        <section id="reports" className="section-padding" style={{ borderTop: '1px solid var(--color-border)' }}>
            <div className="container-max">
                <AnimatedSection>
                    <span className="meta-text" style={{ display: 'block', marginBottom: '24px' }}>
                        09 — REPORTS & EXPORTS
                    </span>
                </AnimatedSection>

                <div className="grid-2" style={{ gap: '80px', alignItems: 'flex-start' }}>
                    <AnimatedSection delay={80}>
                        <h2 className="display-section" style={{ marginBottom: '24px' }}>
                            CLASS<br />
                            <span className="accent-word">REPORTS</span>
                        </h2>
                        <p className="body-text" style={{ maxWidth: '440px', marginBottom: '48px' }}>
                            Generate comprehensive performance reports for your class.
                            Export detailed CSV data or formatted PDF reports for sharing with parents and administrators.
                        </p>

                        {!isTeacherOrAdmin && (
                            <div style={{
                                padding: '16px 20px',
                                border: '1px solid var(--color-border)',
                                borderRadius: '4px',
                                color: 'var(--color-muted)',
                                fontSize: '13px',
                                marginBottom: '32px'
                            }}>
                                This feature is available to <strong>Teachers</strong> and <strong>Admins</strong> only.
                            </div>
                        )}

                        {error && (
                            <div style={{ marginBottom: '24px', padding: '12px', background: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', borderRadius: '4px', color: '#ef4444', fontSize: '13px' }}>
                                {error}
                            </div>
                        )}
                        {success && (
                            <div style={{ marginBottom: '24px', padding: '12px', background: 'rgba(34, 197, 94, 0.05)', border: '1px solid rgba(34, 197, 94, 0.2)', borderRadius: '4px', color: '#22c55e', fontSize: '13px' }}>
                                {success}
                            </div>
                        )}

                        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                            <button
                                className="btn-primary"
                                onClick={() => downloadFile('csv')}
                                disabled={!isTeacherOrAdmin || loading !== null}
                                style={{ opacity: (!isTeacherOrAdmin || loading !== null) ? 0.5 : 1 }}
                            >
                                {loading === 'csv' ? 'Generating...' : 'Export CSV →'}
                            </button>
                            <button
                                className="btn-outlined"
                                onClick={() => downloadFile('pdf')}
                                disabled={!isTeacherOrAdmin || loading !== null}
                                style={{ opacity: (!isTeacherOrAdmin || loading !== null) ? 0.5 : 1 }}
                            >
                                {loading === 'pdf' ? 'Generating...' : 'Export PDF →'}
                            </button>
                        </div>
                    </AnimatedSection>

                    <AnimatedSection delay={160}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                            {[
                                { title: 'Class Performance CSV', desc: 'Individual student scores, attendance and submission data in spreadsheet format.' },
                                { title: 'Formatted PDF Report', desc: 'Professional summary report with class averages and at-risk identification suitable for review.' },
                            ].map(item => (
                                <div
                                    key={item.title}
                                    style={{
                                        padding: '24px',
                                        border: '1px solid var(--color-border)',
                                        borderRadius: '2px',
                                        transition: 'border-color 250ms',
                                    }}
                                    onMouseEnter={e => (e.currentTarget.style.borderColor = 'var(--color-primary)')}
                                    onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--color-border)')}
                                >
                                    <div style={{ fontSize: '15px', fontWeight: 500, marginBottom: '8px', color: 'var(--color-primary)' }}>
                                        {item.title}
                                    </div>
                                    <div className="meta-text">{item.desc}</div>
                                </div>
                            ))}
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    )
}
