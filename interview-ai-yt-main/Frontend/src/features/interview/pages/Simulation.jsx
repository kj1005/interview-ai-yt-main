import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useInterview } from '../hooks/useInterview'
import { evaluateAnswerApi, getHintApi, saveSessionApi } from '../services/interview.api'

const typeColor  = t => t === 'technical' ? { bg: 'rgba(59,130,246,0.12)',  fg: '#60A5FA'  } : { bg: 'rgba(245,158,11,0.12)', fg: '#FBBF24' }
const diffColor  = d => d === 'hard' ? { bg: 'rgba(239,68,68,0.12)', fg: '#F87171' } : d === 'medium' ? { bg: 'rgba(245,158,11,0.1)', fg: '#FBBF24' } : { bg: 'rgba(16,185,129,0.1)', fg: '#34D399' }
const scoreColor = s => s >= 7 ? '#10B981' : s >= 4 ? '#F59E0B' : '#EF4444'

const Simulation = () => {
    const { interviewId } = useParams()
    const navigate = useNavigate()
    const { report, getReportById, loading } = useInterview()

    const [currentIndex, setCurrentIndex] = useState(0)
    const [viewingIndex, setViewingIndex] = useState(0)
    const [userAnswer, setUserAnswer] = useState('')
    const [timeLeft, setTimeLeft] = useState(120)
    const [answers, setAnswers] = useState([])
    const [evaluating, setEvaluating] = useState(false)
    const [currentEval, setCurrentEval] = useState(null)
    const [hint, setHint] = useState('')
    const [showIdeal, setShowIdeal] = useState(false)

    const isReviewing = viewingIndex < currentIndex

    useEffect(() => {
        if (!report && interviewId) getReportById(interviewId)
    }, [interviewId, report])

    useEffect(() => {
        if (currentEval || evaluating || isReviewing) return
        const timer = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) { clearInterval(timer); handleAutoSubmit(); return 0 }
                return prev - 1
            })
        }, 1000)
        return () => clearInterval(timer)
    }, [currentIndex, currentEval, evaluating, isReviewing])

    const handleAutoSubmit = () => handleSubmitAnswer("Time ran out. No answer provided.")
    const currentQuestion = report?.questions?.[currentIndex]
    const viewingQuestion = report?.questions?.[viewingIndex]
    const viewingAnswer = answers[viewingIndex]

    const goToPrev = () => { if (viewingIndex > 0) setViewingIndex(v => v - 1) }
    const goToNext = () => { if (viewingIndex < currentIndex) setViewingIndex(v => v + 1) }

    const handleSubmitAnswer = async (forceAnswer) => {
        const finalAnswer = forceAnswer || userAnswer || "Skipped"
        setEvaluating(true)
        try {
            const ev = await evaluateAnswerApi({ question: currentQuestion.question, userAnswer: finalAnswer, modelAnswer: currentQuestion.answer })
            setCurrentEval(ev)
        } catch {
            setCurrentEval({ score: 0, feedback: "Failed to evaluate. Please try again.", suggestion: "Retry later.", modelAnswer: currentQuestion.answer })
        } finally {
            setEvaluating(false)
        }
    }

    const handleGetHint = async () => {
        try {
            const res = await getHintApi({ question: currentQuestion.question, modelAnswer: currentQuestion.answer })
            setHint(res.hint)
        } catch {}
    }

    const handleNext = async () => {
        const newAnswers = [...answers, {
            questionText: currentQuestion.question,
            userAnswer: userAnswer || "Skipped",
            score: currentEval.score,
            feedback: currentEval.feedback,
            suggestion: currentEval.suggestion || "None",
            modelAnswer: currentEval.modelAnswer
        }]
        const nextIdx = currentIndex + 1
        setAnswers(newAnswers); setUserAnswer(''); setCurrentEval(null); setHint(''); setTimeLeft(120); setShowIdeal(false)
        if (currentIndex < report.questions.length - 1) {
            setCurrentIndex(nextIdx)
            setViewingIndex(nextIdx)
        } else {
            setEvaluating(true)
            await saveSessionApi(interviewId, newAnswers)
            navigate(`/report/${interviewId}`)
        }
    }

    if (loading || !report || !currentQuestion) return (
        <div className="loading-screen">
            <div className="spinner" />
            <p>Loading simulation...</p>
        </div>
    )

    const progressPct = (currentIndex / report.questions.length) * 100
    const displayQ = isReviewing ? viewingQuestion : currentQuestion
    const tColor = typeColor(displayQ?.type)
    const dColor = diffColor(displayQ?.difficulty)
    const timerDanger = timeLeft < 30

    return (
        <div style={{ padding: '2rem', maxWidth: 820, margin: '0 auto', animation: 'fadeInUp 0.4s ease' }}>

            {/* Header row */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
                <div>
                    <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Mock Interview</p>
                    <h1 style={{ fontSize: '1.2rem', fontWeight: 800, color: '#F9FAFB' }}>
                        Question {viewingIndex + 1} <span style={{ color: '#4B5563' }}>/ {report.questions.length}</span>
                        {isReviewing && <span style={{ marginLeft: 10, fontSize: '0.72rem', fontWeight: 700, color: '#F59E0B', background: 'rgba(245,158,11,0.1)', padding: '3px 10px', borderRadius: 99 }}>Reviewing</span>}
                    </h1>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {/* Prev / Next nav */}
                    <button onClick={goToPrev} disabled={viewingIndex === 0}
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '0.4rem 0.75rem', color: viewingIndex === 0 ? '#374151' : '#9CA3AF', cursor: viewingIndex === 0 ? 'not-allowed' : 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
                        ← Prev
                    </button>
                    <button onClick={goToNext} disabled={viewingIndex >= currentIndex}
                        style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 8, padding: '0.4rem 0.75rem', color: viewingIndex >= currentIndex ? '#374151' : '#9CA3AF', cursor: viewingIndex >= currentIndex ? 'not-allowed' : 'pointer', fontSize: '0.8rem', fontWeight: 600 }}>
                        Next →
                    </button>
                    {/* Timer — hide while reviewing */}
                    {!isReviewing && (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', background: timerDanger ? 'rgba(239,68,68,0.1)' : 'rgba(17,24,39,0.6)', border: `1px solid ${timerDanger ? 'rgba(239,68,68,0.3)' : 'rgba(255,255,255,0.07)'}`, borderRadius: 10, padding: '0.5rem 1rem' }}>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={timerDanger ? '#EF4444' : '#6B7280'} strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
                            <span style={{ fontFamily: 'monospace', fontWeight: 700, fontSize: '1.1rem', color: timerDanger ? '#EF4444' : '#D1D5DB' }}>
                                {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Progress bar */}
            <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 99, marginBottom: '1.75rem', overflow: 'hidden' }}>
                <div style={{ width: `${progressPct}%`, height: '100%', background: 'linear-gradient(90deg,#7C3AED,#2563EB)', borderRadius: 99, transition: 'width 0.5s ease' }} />
            </div>

            {/* Question card */}
            <div style={{ background: 'rgba(17,24,39,0.7)', border: `1px solid ${isReviewing ? 'rgba(245,158,11,0.2)' : 'rgba(255,255,255,0.08)'}`, borderRadius: 18, padding: '1.75rem', marginBottom: '1.25rem', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '40%', height: 1, background: 'linear-gradient(90deg,transparent,rgba(124,58,237,0.4),transparent)' }} />
                <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '1rem', flexWrap: 'wrap' }}>
                    <span style={{ background: tColor.bg, color: tColor.fg, fontSize: '0.68rem', fontWeight: 700, padding: '3px 10px', borderRadius: 99, textTransform: 'capitalize' }}>{displayQ?.type}</span>
                    <span style={{ background: dColor.bg, color: dColor.fg, fontSize: '0.68rem', fontWeight: 600, padding: '3px 10px', borderRadius: 99, textTransform: 'capitalize' }}>{displayQ?.difficulty}</span>
                    {displayQ?.topic && <span style={{ background: 'rgba(124,58,237,0.1)', color: '#A78BFA', fontSize: '0.68rem', fontWeight: 600, padding: '3px 10px', borderRadius: 99 }}>{displayQ?.topic}</span>}
                </div>
                <p style={{ fontSize: '1.25rem', fontWeight: 600, color: '#F1F5F9', lineHeight: 1.6 }}>
                    &ldquo;{displayQ?.question}&rdquo;
                </p>
            </div>

            {/* Review panel — shown when browsing past answers */}
            {isReviewing && viewingAnswer && (
                <div style={{ animation: 'fadeInUp 0.3s ease' }}>
                    <div style={{ background: 'rgba(17,24,39,0.7)', border: '1px solid rgba(245,158,11,0.15)', borderRadius: 18, padding: '1.75rem', marginBottom: '1rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                            <div style={{ flex: 1, marginRight: '1rem' }}>
                                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Your Past Answer</p>
                                <p style={{ fontSize: '0.875rem', color: '#D1D5DB', marginTop: 4, lineHeight: 1.6 }}>{viewingAnswer.userAnswer}</p>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: scoreColor(viewingAnswer.score), lineHeight: 1 }}>{viewingAnswer.score}</span>
                                <span style={{ fontSize: '1rem', color: '#4B5563' }}>/10</span>
                            </div>
                        </div>
                        <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>Feedback</p>
                        <p style={{ fontSize: '0.9rem', color: '#D1D5DB', lineHeight: 1.7, marginBottom: '1rem' }}>{viewingAnswer.feedback}</p>
                        {viewingAnswer.suggestion && viewingAnswer.suggestion !== 'None' && (
                            <div style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.18)', borderRadius: 10, padding: '0.75rem 1rem' }}>
                                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#F59E0B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.3rem' }}>💡 Tip</p>
                                <p style={{ fontSize: '0.875rem', color: '#FBBF24' }}>{viewingAnswer.suggestion}</p>
                            </div>
                        )}
                    </div>
                    <button onClick={() => setViewingIndex(currentIndex)}
                        style={{ width: '100%', background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', border: 'none', padding: '0.875rem', borderRadius: 12, fontWeight: 700, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 0 24px rgba(124,58,237,0.25)' }}>
                        Back to Current Question
                    </button>
                </div>
            )}

            {/* Answer / Eval section — only shown on current question */}
            {!isReviewing && !currentEval ? (
                <div style={{ animation: 'fadeInUp 0.3s ease' }}>
                    {/* Hint */}
                    {hint && (
                        <div style={{ background: 'rgba(245,158,11,0.08)', border: '1px solid rgba(245,158,11,0.2)', borderRadius: 10, padding: '0.75rem 1rem', marginBottom: '1rem', display: 'flex', gap: '0.5rem', alignItems: 'flex-start' }}>
                            <span>💡</span>
                            <p style={{ fontSize: '0.875rem', color: '#FBBF24', lineHeight: 1.5 }}>{hint}</p>
                        </div>
                    )}

                    <textarea
                        value={userAnswer}
                        onChange={e => setUserAnswer(e.target.value)}
                        placeholder={currentQuestion.type === 'behavioral'
                            ? "Use the STAR method — Situation, Task, Action, Result..."
                            : "Type your technical response here. Be specific and structured..."}
                        disabled={evaluating}
                        style={{
                            width: '100%', minHeight: 180,
                            background: 'rgba(255,255,255,0.03)',
                            border: '1px solid rgba(255,255,255,0.08)',
                            borderRadius: 14, padding: '1rem 1.25rem',
                            color: '#E5E7EB', fontSize: '0.95rem',
                            fontFamily: 'Inter,sans-serif', resize: 'vertical',
                            outline: 'none', lineHeight: 1.6, transition: 'border-color 0.2s',
                            marginBottom: '1rem',
                        }}
                        onFocus={e => e.target.style.borderColor = 'rgba(124,58,237,0.5)'}
                        onBlur={e => e.target.style.borderColor = 'rgba(255,255,255,0.08)'}
                    />

                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                        <button
                            onClick={() => handleSubmitAnswer()}
                            disabled={evaluating || !userAnswer.trim()}
                            style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', border: 'none', padding: '0.7rem 1.5rem', borderRadius: 10, fontWeight: 700, fontSize: '0.9rem', cursor: evaluating || !userAnswer.trim() ? 'not-allowed' : 'pointer', opacity: (!userAnswer.trim() || evaluating) ? 0.5 : 1, boxShadow: '0 0 20px rgba(124,58,237,0.2)', transition: 'all 0.2s' }}
                        >{evaluating ? '⚡ Evaluating...' : '✓ Submit Answer'}</button>
                        <button
                            onClick={handleGetHint}
                            disabled={evaluating || !!hint}
                            style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: '#9CA3AF', padding: '0.7rem 1.1rem', borderRadius: 10, fontWeight: 600, fontSize: '0.875rem', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.09)'}
                            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
                        >💡 Hint</button>
                        <button
                            onClick={() => handleSubmitAnswer("Skipped")}
                            disabled={evaluating}
                            style={{ marginLeft: 'auto', background: 'none', border: '1px solid rgba(255,255,255,0.06)', color: '#6B7280', padding: '0.7rem 1.1rem', borderRadius: 10, fontWeight: 500, fontSize: '0.875rem', cursor: 'pointer', transition: 'all 0.2s' }}
                            onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)'}
                            onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'}
                        >Skip →</button>
                    </div>
                </div>
            ) : (!isReviewing && (
                <div style={{ animation: 'fadeInUp 0.35s ease' }}>
                    {/* Eval card */}
                    <div style={{ background: 'rgba(17,24,39,0.7)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 18, padding: '1.75rem', marginBottom: '1rem' }}>
                        {/* Score row */}
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '1rem', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                            <div>
                                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em' }}>AI Evaluation</p>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#F9FAFB', marginTop: 2 }}>Your Response</h3>
                            </div>
                            <div style={{ textAlign: 'right' }}>
                                <span style={{ fontSize: '2.5rem', fontWeight: 900, color: scoreColor(currentEval.score), lineHeight: 1 }}>{currentEval.score}</span>
                                <span style={{ fontSize: '1rem', color: '#4B5563' }}>/10</span>
                            </div>
                        </div>

                        {/* Feedback */}
                        <div style={{ marginBottom: '1rem' }}>
                            <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>Feedback</p>
                            <p style={{ fontSize: '0.9rem', color: '#D1D5DB', lineHeight: 1.7 }}>{currentEval.feedback}</p>
                        </div>

                        {/* Suggestion */}
                        {currentEval.suggestion && currentEval.suggestion !== 'None' && (
                            <div style={{ background: 'rgba(245,158,11,0.07)', border: '1px solid rgba(245,158,11,0.18)', borderRadius: 10, padding: '0.75rem 1rem', marginBottom: '1rem' }}>
                                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#F59E0B', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.3rem' }}>💡 Actionable Tip</p>
                                <p style={{ fontSize: '0.875rem', color: '#FBBF24', lineHeight: 1.6 }}>{currentEval.suggestion}</p>
                            </div>
                        )}

                        {/* Ideal answer toggle */}
                        <button
                            onClick={() => setShowIdeal(!showIdeal)}
                            style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.18)', borderRadius: 8, padding: '0.5rem 1rem', color: '#60A5FA', fontSize: '0.82rem', fontWeight: 600, cursor: 'pointer', marginBottom: showIdeal ? '0.75rem' : 0, transition: 'all 0.2s' }}
                        >{showIdeal ? '▲ Hide' : '▼ Show'} Ideal Answer</button>

                        {showIdeal && currentEval.modelAnswer && (
                            <div style={{ background: 'rgba(59,130,246,0.06)', border: '1px solid rgba(59,130,246,0.15)', borderRadius: 10, padding: '0.85rem 1rem', animation: 'fadeInUp 0.2s ease' }}>
                                <p style={{ fontSize: '0.72rem', fontWeight: 700, color: '#3B82F6', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.4rem' }}>Ideal Answer</p>
                                <p style={{ fontSize: '0.875rem', color: '#93C5FD', lineHeight: 1.7 }}>{currentEval.modelAnswer}</p>
                            </div>
                        )}
                    </div>

                    <button
                        onClick={handleNext}
                        style={{ width: '100%', background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', border: 'none', padding: '0.875rem', borderRadius: 12, fontWeight: 700, fontSize: '1rem', cursor: 'pointer', boxShadow: '0 0 24px rgba(124,58,237,0.25)', transition: 'all 0.2s' }}
                        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 8px 28px rgba(124,58,237,0.4)'; }}
                        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 24px rgba(124,58,237,0.25)'; }}
                    >
                        {currentIndex < report.questions.length - 1 ? 'Next Question →' : '🏁 Finish & View Report'}
                    </button>
                </div>
            ))}

        </div>
    )
}

export default Simulation
