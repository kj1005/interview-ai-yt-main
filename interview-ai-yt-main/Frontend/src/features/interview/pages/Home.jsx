import React, { useState, useRef, useContext } from 'react'
import { useInterview } from '../hooks/useInterview.js'
import { useAuth } from '../../auth/hooks/useAuth'
import { InterviewContext } from '../interview.context'
import { useNavigate } from 'react-router'
import './Home.scss'

const SENIORITY = ['Intern', 'Junior', 'Mid-Level', 'Senior', 'Lead', 'Principal', 'Staff']

const Home = () => {
    const { loading, generateReport } = useInterview()
    const { user } = useAuth()
    const context = useContext(InterviewContext)
    const reports = context?.reports || []
    const navigate = useNavigate()

    const [jobDescription, setJobDescription] = useState('')
    const [selfDescription, setSelfDescription] = useState('')
    const [resumeFile, setResumeFile] = useState(null)
    const [seniority, setSeniority] = useState('Mid-Level')
    const [dragOver, setDragOver] = useState(false)
    const resumeInputRef = useRef()

    const handleDrop = (e) => {
        e.preventDefault()
        setDragOver(false)
        const file = e.dataTransfer.files[0]
        if (file) setResumeFile(file)
    }

    const handleGenerateReport = async () => {
        const file = resumeInputRef.current?.files?.[0] || resumeFile
        const enrichedJD = `[Seniority: ${seniority}]\n\n${jobDescription}`
        const data = await generateReport({ jobDescription: enrichedJD, selfDescription, resumeFile: file })
        if (data && data._id) navigate(`/analysis/${data._id}`)
    }

    const completedReports = reports.filter(r => r.sessionScore)
    const avgScore = completedReports.length > 0
        ? (completedReports.reduce((s, r) => s + r.sessionScore, 0) / completedReports.length).toFixed(1)
        : null

    if (loading) {
        return (
            <div className="nmp-loading">
                <div className="nmp-loading__orb" />
                <p className="nmp-loading__text">Synthesizing neural interview matrix<span className="nmp-loading__dots">...</span></p>
            </div>
        )
    }

    return (
        <div className="nmp">
            {/* Background glow */}
            <div className="nmp__bg-glow" />

            {/* Header */}
            <div className="nmp__header">
                <h1 className="nmp__title">Create Your Interview Plan</h1>
                <p className="nmp__subtitle">
                    Fill in the job details and your background — the AI will generate a tailored interview strategy for you.
                </p>
            </div>

            {/* Main 3-column grid */}
            <div className="nmp__grid">

                {/* ── LEFT CARD: Job Description ── */}
                <div className="nmp__card">
                    <div className="nmp__card-header">
                        <div className="nmp__card-avatar nmp__card-avatar--purple">JD</div>
                        <div>
                            <p className="nmp__card-title">Job Description</p>
                            <p className="nmp__card-subtitle">Paste the role you're targeting</p>
                        </div>
                    </div>

                    <div className="nmp__card-body">
                        <p className="nmp__field-label">Job Details</p>
                        <textarea
                            className="nmp__textarea"
                            value={jobDescription}
                            onChange={e => setJobDescription(e.target.value)}
                            placeholder={"Paste job description, technical requirements, or role-specific cultural markers here..."}
                            maxLength={5000}
                        />

                        {/* Seniority slider */}
                        <div className="nmp__seniority">
                            <p className="nmp__field-label" style={{ marginBottom: '0.5rem' }}>Seniority Level</p>
                            <div className="nmp__seniority-track">
                                {SENIORITY.map(s => (
                                    <button
                                        key={s}
                                        className={`nmp__seniority-btn ${seniority === s ? 'nmp__seniority-btn--active' : ''}`}
                                        onClick={() => setSeniority(s)}
                                    >{s}</button>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── CENTER: Launch Button ── */}
                {/* ── CENTER: Generate Button ── */}
                <div className="nmp__center">
                    <div className="nmp__launch-wrap">
                        <div className="nmp__launch-orb">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                            </svg>
                        </div>
                        <button
                            className="nmp__launch-btn"
                            onClick={handleGenerateReport}
                            disabled={!jobDescription.trim()}
                        >
                            Generate<br/>Plan
                        </button>
                    </div>
                </div>

                {/* ── RIGHT CARD: Your Profile ── */}
                <div className="nmp__card">
                    <div className="nmp__card-header">
                        <div className="nmp__card-avatar nmp__card-avatar--blue">You</div>
                        <div>
                            <p className="nmp__card-title">Your Profile</p>
                            <p className="nmp__card-subtitle">Resume &amp; background</p>
                        </div>
                    </div>

                    <div className="nmp__card-body">
                        {/* File drop zone */}
                        <label
                            htmlFor="resume-upload"
                            className={`nmp__dropzone ${dragOver ? 'nmp__dropzone--over' : ''} ${resumeFile ? 'nmp__dropzone--filled' : ''}`}
                            onDragOver={e => { e.preventDefault(); setDragOver(true) }}
                            onDragLeave={() => setDragOver(false)}
                            onDrop={handleDrop}
                        >
                            {resumeFile ? (
                                <>
                                    <div className="nmp__dropzone-icon">📄</div>
                                    <p className="nmp__dropzone-name">{resumeFile.name}</p>
                                    <p className="nmp__dropzone-meta">{(resumeFile.size / 1024 / 1024).toFixed(2)} MB · Ready</p>
                                </>
                            ) : (
                                <>
                                    <div className="nmp__dropzone-icon">
                                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                            <polyline points="14 2 14 8 20 8"/>
                                        </svg>
                                    </div>
                                    <p className="nmp__dropzone-title">Upload Your Resume</p>
                                    <p className="nmp__dropzone-meta">Drag &amp; drop or click · PDF or DOCX</p>
                                    <div className="nmp__dropzone-dots">
                                        <span/><span/><span/>
                                    </div>
                                </>
                            )}
                            <input
                                id="resume-upload"
                                type="file"
                                accept=".pdf,.docx"
                                hidden
                                ref={resumeInputRef}
                                onChange={e => setResumeFile(e.target.files[0])}
                            />
                        </label>

                        {/* OR self description */}
                        <div className="nmp__or-divider"><span>or describe yourself</span></div>
                        <textarea
                            className="nmp__textarea nmp__textarea--sm"
                            value={selfDescription}
                            onChange={e => setSelfDescription(e.target.value)}
                            placeholder="Years of experience, core skills, tech stack..."
                        />


                    </div>
                </div>
            </div>

            {/* ── Generate CTA ── */}
            <div className="nmp__cta-row">
                <button
                    className="nmp__cta-btn"
                    onClick={handleGenerateReport}
                    disabled={!jobDescription.trim()}
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>
                    </svg>
                    Generate Interview Plan
                </button>
                {!jobDescription.trim() && (
                    <p className="nmp__cta-hint">Add a job description to get started</p>
                )}
            </div>

            {/* ── Bottom Status Bar ── */}
            <div className="nmp__status-bar">
                <div className="nmp__stat">
                    <p className="nmp__stat-label">Previous Synths</p>
                    <p className="nmp__stat-val">{reports.length > 0 ? `${String(reports.length).padStart(2,'0')} · Sess` : '—'}</p>
                </div>
                <div className="nmp__stat">
                    <p className="nmp__stat-label">Completed Mocks</p>
                    <p className="nmp__stat-val">{completedReports.length > 0 ? `${String(completedReports.length).padStart(2,'0')} · ${avgScore}/10 x${completedReports.length}` : '—'}</p>
                </div>
                <div className="nmp__stat">
                    <p className="nmp__stat-label">Reality Format</p>
                    <p className="nmp__stat-val">QUANTUM_SIM</p>
                </div>
                <div className="nmp__status-right">
                    <div className="nmp__user-badge">
                        <div className="nmp__user-avatar">{user?.username?.charAt(0).toUpperCase()}</div>
                        <span className="nmp__user-name">{user?.username}</span>
                    </div>
                    <span className="nmp__collab-badge">● Active Session</span>
                </div>
            </div>
        </div>
    )
}

export default Home