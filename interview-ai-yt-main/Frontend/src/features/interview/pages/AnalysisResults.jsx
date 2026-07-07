import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useInterview } from '../hooks/useInterview'

const AnalysisResults = () => {
    const { interviewId } = useParams()
    const navigate = useNavigate()
    const { report, getReportById, loading } = useInterview()

    useEffect(() => {
        if (interviewId) getReportById(interviewId)
    }, [interviewId])

    if (loading || !report) {
        return (
            <div className="loading-screen">
                <div className="spinner" />
                <p>Loading your analysis...</p>
            </div>
        )
    }

    const scoreColor = report.matchScore >= 80 ? '#10B981' : report.matchScore >= 60 ? '#F59E0B' : '#EF4444'
    const scoreLabel = report.matchScore >= 80 ? 'Excellent' : report.matchScore >= 60 ? 'Good' : 'Needs Work'

    return (
        <div style={{ padding: '2rem', maxWidth: 1000, margin: '0 auto', animation: 'fadeInUp 0.4s ease' }}>

            {/* Header */}
            <div style={{ marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>
                        Session Complete
                    </p>
                    <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#F9FAFB', marginBottom: 4 }}>
                        Interview Analysis
                    </h1>
                    <p style={{ color: '#6B7280', fontSize: '0.875rem' }}>{report.title}</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button
                        onClick={() => navigate(`/practice/${report._id}`)}
                        style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#D1D5DB', padding: '0.65rem 1.25rem', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', transition: 'all 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                    >📚 Practice</button>
                    <button
                        onClick={() => navigate(`/simulation/${report._id}`)}
                        style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', border: 'none', color: 'white', padding: '0.65rem 1.25rem', borderRadius: 10, fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer', boxShadow: '0 0 20px rgba(124,58,237,0.25)', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(124,58,237,0.4)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 20px rgba(124,58,237,0.25)'; }}
                    >🎯 Start Mock Interview</button>
                </div>
            </div>

            {/* Score + Summary row */}
            <div style={{ display: 'grid', gridTemplateColumns: '200px 1fr', gap: '1.5rem', marginBottom: '1.5rem', alignItems: 'stretch' }}>
                {/* Big Score Circle */}
                <div style={{
                    background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 20,
                    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '2rem',
                    position: 'relative', overflow: 'hidden',
                }}>
                    <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(circle, ${scoreColor}12 0%, transparent 65%)`, pointerEvents: 'none' }} />
                    <div style={{
                        width: 110, height: 110, borderRadius: '50%',
                        border: `3px solid ${scoreColor}55`,
                        boxShadow: `0 0 40px ${scoreColor}25, inset 0 0 30px ${scoreColor}08`,
                        display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                        background: `radial-gradient(circle, ${scoreColor}10 0%, transparent 70%)`,
                    }}>
                        <span style={{ fontSize: '2.5rem', fontWeight: 900, color: '#F9FAFB', lineHeight: 1 }}>{report.matchScore}</span>
                        <span style={{ fontSize: '0.65rem', color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Total Score</span>
                    </div>
                    <div style={{ marginTop: '0.75rem', background: `${scoreColor}18`, color: scoreColor, fontSize: '0.72rem', fontWeight: 700, padding: '3px 12px', borderRadius: 99, border: `1px solid ${scoreColor}35`, textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                        {scoreLabel}
                    </div>
                </div>

                {/* Strengths + Gaps */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    {/* Key Strengths */}
                    <div style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(16,185,129,0.15)', borderRadius: 16, padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, right: 0, width: 80, height: 80, background: 'radial-gradient(circle at top right, rgba(16,185,129,0.1), transparent 70%)' }} />
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '1rem' }}>✅</span>
                            <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: '#34D399', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Key Strengths</h3>
                        </div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            {(report.strengths || []).slice(0, 4).map((s, i) => (
                                <li key={i} style={{ fontSize: '0.82rem', color: '#9CA3AF', display: 'flex', gap: '0.5rem' }}>
                                    <span style={{ color: '#34D399', flexShrink: 0 }}>›</span> {s}
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Growth Areas */}
                    <div style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(239,68,68,0.15)', borderRadius: 16, padding: '1.25rem', position: 'relative', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: 0, right: 0, width: 80, height: 80, background: 'radial-gradient(circle at top right, rgba(239,68,68,0.08), transparent 70%)' }} />
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                            <span style={{ fontSize: '1rem' }}>⚠️</span>
                            <h3 style={{ fontSize: '0.82rem', fontWeight: 700, color: '#F87171', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Growth Areas</h3>
                        </div>
                        <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                            {(report.skillGaps || []).slice(0, 4).map((g, i) => (
                                <li key={i} style={{ fontSize: '0.82rem', color: '#9CA3AF', display: 'flex', gap: '0.5rem' }}>
                                    <span style={{ color: '#F87171', flexShrink: 0 }}>›</span> {g}
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Matched Skills */}
            {report.matchedSkills?.length > 0 && (
                <div style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '1.25rem', marginBottom: '1.5rem' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>Matched Skills</p>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                        {report.matchedSkills.map((s, i) => (
                            <span key={i} style={{ background: 'rgba(124,58,237,0.12)', color: '#A78BFA', fontSize: '0.78rem', fontWeight: 600, padding: '4px 12px', borderRadius: 99, border: '1px solid rgba(124,58,237,0.2)' }}>
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            )}

            {/* Preparation Roadmap */}
            {report.preparationPlan?.length > 0 && (
                <div style={{ marginBottom: '1.5rem' }}>
                    <h2 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1.25rem' }}>
                        Preparation Roadmap — {report.preparationPlan.length} Day Plan
                    </h2>
                    {/* Timeline container */}
                    <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                        {/* Vertical line */}
                        <div style={{ position: 'absolute', left: '0.6rem', top: 0, bottom: 0, width: 2, background: 'linear-gradient(180deg,#7C3AED,#2563EB,rgba(37,99,235,0.1))' }} />

                        {report.preparationPlan.map((day, i) => (
                            <div key={i} style={{ position: 'relative', marginBottom: i < report.preparationPlan.length - 1 ? '1.25rem' : 0 }}>
                                {/* Circle node */}
                                <div style={{ position: 'absolute', left: '-2rem', top: '1.1rem', width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#2563EB)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.6rem', fontWeight: 800, color: 'white', zIndex: 1, boxShadow: '0 0 12px rgba(124,58,237,0.5)' }}>
                                    {day.day}
                                </div>
                                {/* Card */}
                                <div style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 14, padding: '1.25rem', transition: 'all 0.2s' }}
                                    onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.3)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                                    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.transform = 'none'; }}
                                >
                                    <p style={{ fontSize: '0.9rem', fontWeight: 700, color: '#E5E7EB', marginBottom: '0.75rem' }}>{day.focus}</p>
                                    {day.topics?.map((t, j) => (
                                        <div key={j} style={{ marginBottom: '0.6rem', paddingLeft: '0.75rem', borderLeft: '2px solid rgba(124,58,237,0.25)' }}>
                                            <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#A78BFA', marginBottom: 4 }}>{t.name}</p>
                                            {t.subtopics?.length > 0 && (
                                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4, marginBottom: 6 }}>
                                                    {t.subtopics.slice(0, 4).map((st, k) => (
                                                        <span key={k} style={{ background: 'rgba(255,255,255,0.05)', color: '#9CA3AF', fontSize: '0.7rem', padding: '2px 8px', borderRadius: 99, border: '1px solid rgba(255,255,255,0.06)' }}>{st}</span>
                                                    ))}
                                                </div>
                                            )}
                                            {t.resources?.length > 0 && (
                                                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                                                    {t.resources.slice(0, 2).map((res, k) => (
                                                        <a key={k} href={res.url} target="_blank" rel="noreferrer"
                                                            style={{ fontSize: '0.7rem', color: '#60A5FA', textDecoration: 'none', background: 'rgba(59,130,246,0.08)', padding: '2px 8px', borderRadius: 99, border: '1px solid rgba(59,130,246,0.15)' }}
                                                            onMouseEnter={e => e.target.style.textDecoration = 'underline'}
                                                            onMouseLeave={e => e.target.style.textDecoration = 'none'}
                                                        >
                                                            🔗 {res.title}
                                                        </a>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Questions Preview */}
            <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                    <h2 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        Question Breakdown — {report.questions?.length || 0} Questions
                    </h2>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {(report.questions || []).map((q, i) => (
                        <div key={i} style={{
                            background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 14,
                            padding: '1rem 1.25rem', display: 'flex', gap: '1rem', alignItems: 'flex-start',
                            transition: 'all 0.2s',
                        }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.2)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
                        >
                            <div style={{ minWidth: 28, height: 28, borderRadius: 8, background: 'rgba(124,58,237,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.72rem', fontWeight: 800, color: '#7C3AED', flexShrink: 0 }}>
                                {String(i + 1).padStart(2, '0')}
                            </div>
                            <div style={{ flex: 1 }}>
                                <p style={{ fontSize: '0.875rem', fontWeight: 500, color: '#E5E7EB', marginBottom: '0.4rem', lineHeight: 1.5 }}>&ldquo;{q.question}&rdquo;</p>
                                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                                    <span style={{ background: q.type === 'technical' ? 'rgba(59,130,246,0.12)' : 'rgba(245,158,11,0.12)', color: q.type === 'technical' ? '#60A5FA' : '#FBBF24', fontSize: '0.68rem', fontWeight: 700, padding: '2px 8px', borderRadius: 99, textTransform: 'capitalize' }}>
                                        {q.type}
                                    </span>
                                    <span style={{ background: q.difficulty === 'hard' ? 'rgba(239,68,68,0.12)' : q.difficulty === 'medium' ? 'rgba(245,158,11,0.1)' : 'rgba(16,185,129,0.1)', color: q.difficulty === 'hard' ? '#F87171' : q.difficulty === 'medium' ? '#FBBF24' : '#34D399', fontSize: '0.68rem', fontWeight: 600, padding: '2px 8px', borderRadius: 99, textTransform: 'capitalize' }}>
                                        {q.difficulty}
                                    </span>
                                    {q.topic && <span style={{ background: 'rgba(124,58,237,0.1)', color: '#A78BFA', fontSize: '0.68rem', fontWeight: 600, padding: '2px 8px', borderRadius: 99 }}>{q.topic}</span>}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom CTA */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginTop: '2.5rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <button onClick={() => navigate(`/practice/${report._id}`)}
                    style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', color: '#D1D5DB', padding: '0.75rem 1.5rem', borderRadius: 12, fontWeight: 600, cursor: 'pointer', fontSize: '0.9rem', transition: 'all 0.2s' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.06)'}
                >📚 Practice Questions</button>
                <button onClick={() => navigate(`/simulation/${report._id}`)}
                    style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', border: 'none', color: 'white', padding: '0.75rem 1.75rem', borderRadius: 12, fontWeight: 700, cursor: 'pointer', fontSize: '0.9rem', boxShadow: '0 0 24px rgba(124,58,237,0.25)', transition: 'all 0.2s' }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(124,58,237,0.4)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 24px rgba(124,58,237,0.25)'; }}
                >🎯 Start Mock Interview</button>
            </div>
        </div>
    )
}

export default AnalysisResults
