import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useInterview } from '../hooks/useInterview'

const diffColor = d => d === 'hard' ? { bg: 'rgba(239,68,68,0.12)', fg: '#F87171' } : d === 'medium' ? { bg: 'rgba(245,158,11,0.1)', fg: '#FBBF24' } : { bg: 'rgba(16,185,129,0.1)', fg: '#34D399' }

const Practice = () => {
    const { interviewId } = useParams()
    const navigate = useNavigate()
    const { report, getReportById, loading } = useInterview()
    const [visibleAnswers, setVisibleAnswers] = useState({})

    useEffect(() => { if (interviewId) getReportById(interviewId) }, [interviewId])

    if (loading || !report) return (
        <div className="loading-screen"><div className="spinner" /><p>Loading Practice Mode...</p></div>
    )

    const toggleAnswer = (i) => setVisibleAnswers(prev => ({ ...prev, [i]: !prev[i] }))

    const grouped = report.questions.reduce((acc, q) => {
        const cat = q.type === 'technical' ? 'Technical Concepts' : 'Behavioral & Scenario'
        if (!acc[cat]) acc[cat] = []
        acc[cat].push({ ...q, _originalIndex: report.questions.indexOf(q) })
        return acc
    }, {})

    return (
        <div style={{ padding: '2rem', maxWidth: 900, margin: '0 auto', animation: 'fadeInUp 0.4s ease' }}>

            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 4 }}>Practice Mode</p>
                    <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#F9FAFB' }}>Practice Questions</h1>
                    <p style={{ color: '#6B7280', fontSize: '0.875rem', marginTop: 4 }}>Review questions for <span style={{ color: '#A78BFA' }}>{report.title}</span> — no timer pressure.</p>
                </div>
                <div style={{ display: 'flex', gap: '0.75rem' }}>
                    <button onClick={() => navigate(`/analysis/${report._id}`)}
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#9CA3AF', padding: '0.65rem 1.1rem', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer' }}>
                        ← Analysis
                    </button>
                    <button onClick={() => navigate(`/simulation/${report._id}`)}
                        style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', border: 'none', color: 'white', padding: '0.65rem 1.25rem', borderRadius: 10, fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer', boxShadow: '0 0 20px rgba(124,58,237,0.2)' }}>
                        Start Mock →
                    </button>
                </div>
            </div>

            {Object.entries(grouped).map(([category, questions], cIdx) => (
                <div key={cIdx} style={{ marginBottom: '2.5rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                        <span style={{ fontSize: '1.1rem' }}>{cIdx === 0 ? '⚙️' : '🧠'}</span>
                        <h2 style={{ fontSize: '1rem', fontWeight: 700, color: '#D1D5DB' }}>{category}</h2>
                        <span style={{ background: 'rgba(124,58,237,0.12)', color: '#A78BFA', fontSize: '0.7rem', fontWeight: 700, padding: '2px 10px', borderRadius: 99 }}>{questions.length}</span>
                        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.05)' }} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                        {questions.map((q, i) => {
                            const dc = diffColor(q.difficulty)
                            const idx = q._originalIndex
                            const open = visibleAnswers[idx]
                            return (
                                <div key={i} style={{ background: 'rgba(17,24,39,0.6)', border: `1px solid ${open ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.07)'}`, borderRadius: 14, overflow: 'hidden', transition: 'border-color 0.2s' }}>
                                    <div style={{ padding: '1.25rem 1.5rem' }}>
                                        <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.75rem', flexWrap: 'wrap' }}>
                                            <span style={{ background: dc.bg, color: dc.fg, fontSize: '0.68rem', fontWeight: 700, padding: '2px 10px', borderRadius: 99, textTransform: 'capitalize' }}>{q.difficulty}</span>
                                            {q.topic && <span style={{ background: 'rgba(124,58,237,0.1)', color: '#A78BFA', fontSize: '0.68rem', fontWeight: 600, padding: '2px 10px', borderRadius: 99 }}>{q.topic}</span>}
                                        </div>
                                        <p style={{ fontSize: '0.95rem', fontWeight: 500, color: '#E5E7EB', lineHeight: 1.6, marginBottom: '1rem' }}>{q.question}</p>
                                        <button
                                            onClick={() => toggleAnswer(idx)}
                                            style={{ background: open ? 'rgba(124,58,237,0.12)' : 'rgba(255,255,255,0.04)', border: `1px solid ${open ? 'rgba(124,58,237,0.25)' : 'rgba(255,255,255,0.08)'}`, color: open ? '#A78BFA' : '#6B7280', fontSize: '0.8rem', fontWeight: 600, padding: '0.4rem 1rem', borderRadius: 8, cursor: 'pointer', transition: 'all 0.2s' }}
                                        >{open ? '▲ Hide Answer' : '▼ Show Answer'}</button>
                                    </div>

                                    {open && (
                                        <div style={{ borderTop: '1px solid rgba(124,58,237,0.15)', background: 'rgba(124,58,237,0.04)', padding: '1.25rem 1.5rem', animation: 'fadeInUp 0.2s ease' }}>
                                            <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#7C3AED', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>Ideal Approach</p>
                                            <p style={{ fontSize: '0.9rem', color: '#C4B5FD', lineHeight: 1.7 }}>{q.answer}</p>
                                            {q.intention && (
                                                <>
                                                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '0.75rem', marginBottom: '0.3rem' }}>Interviewer Intent</p>
                                                    <p style={{ fontSize: '0.85rem', color: '#9CA3AF', lineHeight: 1.6 }}>{q.intention}</p>
                                                </>
                                            )}
                                        </div>
                                    )}
                                </div>
                            )
                        })}
                    </div>
                </div>
            ))}
        </div>
    )
}

export default Practice
