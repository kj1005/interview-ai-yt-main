import React, { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useInterview } from '../hooks/useInterview'

const scoreColor = s => s >= 7 ? '#10B981' : s >= 4 ? '#F59E0B' : '#EF4444'

const SessionReport = () => {
    const { interviewId } = useParams()
    const navigate = useNavigate()
    const { report, getReportById, loading } = useInterview()

    useEffect(() => { if (interviewId) getReportById(interviewId) }, [interviewId])

    if (loading || !report) return (
        <div className="loading-screen"><div className="spinner" /><p>Loading Session Report...</p></div>
    )

    const sc = scoreColor(report.sessionScore)

    return (
        <div style={{ padding: '2rem', maxWidth: 900, margin: '0 auto', animation: 'fadeInUp 0.4s ease' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Session Report</p>
                    <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#F9FAFB' }}>AcePrep Interview Report</h1>
                    <p style={{ color: '#6B7280', fontSize: '0.875rem', marginTop: 4 }}>{report.title}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem', flexShrink: 0 }}>
                    <button onClick={() => window.print()} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#9CA3AF', padding: '0.65rem 1.1rem', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer' }}>
                        🖨 Print
                    </button>
                    <button onClick={() => navigate('/dashboard')} style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', border: 'none', color: 'white', padding: '0.65rem 1.25rem', borderRadius: 10, fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer' }}>
                        Dashboard
                    </button>
                </div>
            </div>

            {/* Score summary */}
            <div style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 18, padding: '2rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle at 80% 50%, ${sc}10 0%, transparent 60%)`, pointerEvents: 'none' }} />
                <div style={{ width: 90, height: 90, borderRadius: '50%', border: `3px solid ${sc}55`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: `radial-gradient(circle,${sc}10,transparent 70%)`, flexShrink: 0 }}>
                    <span style={{ fontSize: '2rem', fontWeight: 900, color: '#F9FAFB', lineHeight: 1 }}>{report.sessionScore?.toFixed(1) || '0.0'}</span>
                    <span style={{ fontSize: '0.65rem', color: '#6B7280', textTransform: 'uppercase' }}>/ 10</span>
                </div>
                <div>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 4 }}>Overall Performance</p>
                    <p style={{ fontSize: '1.4rem', fontWeight: 800, color: sc }}>{report.sessionScore >= 7 ? 'Excellent' : report.sessionScore >= 4 ? 'Good Progress' : 'Needs Improvement'}</p>
                    <p style={{ fontSize: '0.82rem', color: '#6B7280', marginTop: 2 }}>{report.answers?.length || 0} questions answered</p>
                </div>
            </div>

            {/* Improvement area */}
            {report.improvementArea && (
                <div style={{ background: 'rgba(239,68,68,0.06)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 14, padding: '1.25rem 1.5rem', marginBottom: '1.5rem' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#EF4444', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>⚠️ Areas for Improvement</p>
                    <p style={{ fontSize: '0.9rem', color: '#FCA5A5', lineHeight: 1.7 }}>{report.improvementArea}</p>
                </div>
            )}

            {/* Question breakdown */}
            <h2 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>Question Breakdown</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {report.answers?.map((ans, i) => {
                    const sc2 = scoreColor(ans.score)
                    return (
                        <div key={i} style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, overflow: 'hidden' }}>
                            {/* Q header */}
                            <div style={{ padding: '1rem 1.5rem', borderBottom: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', flex: 1 }}>
                                    <span style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', fontSize: '0.7rem', fontWeight: 800, padding: '3px 9px', borderRadius: 99, flexShrink: 0, marginTop: 1 }}>Q{i + 1}</span>
                                    <p style={{ fontSize: '0.9rem', fontWeight: 600, color: '#E5E7EB', lineHeight: 1.5 }}>{ans.questionText}</p>
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                    <span style={{ fontSize: '1.5rem', fontWeight: 900, color: sc2 }}>{ans.score}</span>
                                    <span style={{ fontSize: '0.8rem', color: '#4B5563' }}>/10</span>
                                </div>
                            </div>
                            {/* Body */}
                            <div style={{ padding: '1rem 1.5rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                                <div>
                                    <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.3rem' }}>Your Answer</p>
                                    <p style={{ fontSize: '0.875rem', color: '#9CA3AF', lineHeight: 1.6, background: 'rgba(255,255,255,0.02)', padding: '0.75rem', borderRadius: 8 }}>{ans.userAnswer}</p>
                                </div>
                                <div>
                                    <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.3rem' }}>Feedback</p>
                                    <p style={{ fontSize: '0.875rem', color: '#D1D5DB', lineHeight: 1.6 }}>{ans.feedback}</p>
                                </div>
                                <div style={{ background: 'rgba(124,58,237,0.06)', border: '1px solid rgba(124,58,237,0.12)', borderRadius: 10, padding: '0.75rem 1rem' }}>
                                    <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.3rem' }}>Ideal Approach</p>
                                    <p style={{ fontSize: '0.875rem', color: '#C4B5FD', lineHeight: 1.6 }}>{ans.modelAnswer}</p>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default SessionReport
