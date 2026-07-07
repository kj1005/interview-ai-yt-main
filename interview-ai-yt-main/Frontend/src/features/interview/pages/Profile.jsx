import React, { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../auth/hooks/useAuth';
import { useInterview } from '../hooks/useInterview';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const Profile = () => {
    const { user } = useAuth();
    const { reports, getReports, loading } = useInterview();
    const navigate = useNavigate();

    useEffect(() => { getReports(); }, []);

    const completedReports = reports ? reports.filter(r => r.sessionScore) : [];
    const avgScore = completedReports.length > 0
        ? (completedReports.reduce((sum, r) => sum + r.sessionScore, 0) / completedReports.length).toFixed(1)
        : null;

    const weakestArea = (() => {
        const done = reports ? reports.filter(r => r.sessionScore && r.answers?.length) : [];
        if (!done.length) return 'Not enough data';
        let ts = 0, tc = 0, bs = 0, bc = 0;
        done.forEach(r => r.answers.forEach((a, i) => {
            const q = r.questions?.[i];
            if (q?.type === 'technical') { ts += a.score; tc++; } else { bs += a.score; bc++; }
        }));
        const ta = tc > 0 ? ts / tc : 10, ba = bc > 0 ? bs / bc : 10;
        if (ta > 8 && ba > 8) return "You're doing great!";
        return ta < ba ? 'Technical Concepts' : 'Behavioral Questions';
    })();

    const chartData = completedReports.slice().reverse().map((r, i) => ({
        name: `S${i + 1}`,
        score: parseFloat(r.sessionScore.toFixed(1)),
        label: r.title,
    }));

    const statCards = [
        { label: 'Total Sessions', value: reports?.length ?? 0, color: '#7C3AED', icon: '📋' },
        { label: 'Completed', value: completedReports.length, color: '#2563EB', icon: '✅' },
        { label: 'Avg Score', value: avgScore ? `${avgScore}/10` : '—', color: '#10B981', icon: '⭐' },
        { label: 'Weakest Area', value: weakestArea, color: '#F59E0B', icon: '⚠️', small: true },
    ];

    return (
        <div style={{ padding: '2rem', maxWidth: 1000, margin: '0 auto', animation: 'fadeInUp 0.4s ease' }}>

            {/* Header */}
            <div style={{
                background: 'linear-gradient(135deg, rgba(124,58,237,0.1) 0%, rgba(37,99,235,0.08) 100%)',
                border: '1px solid rgba(124,58,237,0.2)',
                borderRadius: 20, padding: '2rem', marginBottom: '2rem',
                display: 'flex', alignItems: 'center', gap: '1.5rem',
                position: 'relative', overflow: 'hidden',
            }}>
                <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translateX(-50%)', width: '50%', height: 1, background: 'linear-gradient(90deg,transparent,rgba(124,58,237,0.5),transparent)' }} />
                <div style={{
                    width: 80, height: 80, borderRadius: '50%',
                    background: 'linear-gradient(135deg,#7C3AED,#2563EB)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '2.2rem', fontWeight: 800, color: 'white',
                    boxShadow: '0 0 30px rgba(124,58,237,0.35)', flexShrink: 0,
                }}>
                    {user?.username?.charAt(0).toUpperCase()}
                </div>
                <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
                        <h1 style={{ fontSize: '1.6rem', fontWeight: 800, color: '#F9FAFB' }}>{user?.username}</h1>
                        <span style={{ background: 'rgba(124,58,237,0.15)', color: '#A78BFA', fontSize: '0.7rem', fontWeight: 700, padding: '3px 10px', borderRadius: 99, border: '1px solid rgba(124,58,237,0.25)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
                            Candidate
                        </span>
                    </div>
                    <p style={{ color: '#6B7280', fontSize: '0.9rem', marginTop: 4 }}>{user?.email}</p>
                </div>
                <button
                    onClick={() => navigate('/dashboard')}
                    style={{
                        background: 'linear-gradient(135deg,#7C3AED,#2563EB)',
                        color: 'white', border: 'none',
                        padding: '0.7rem 1.4rem', borderRadius: 10,
                        fontWeight: 700, fontSize: '0.875rem', cursor: 'pointer',
                        boxShadow: '0 0 20px rgba(124,58,237,0.25)',
                        transition: 'all 0.2s ease', whiteSpace: 'nowrap',
                    }}
                    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(124,58,237,0.4)'; }}
                    onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 0 20px rgba(124,58,237,0.25)'; }}
                >
                    + New Interview
                </button>
            </div>

            {/* Stat Cards */}
            <h2 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>Performance Dashboard</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '0.75rem', marginBottom: '1.5rem' }}>
                {statCards.map(s => (
                    <div key={s.label} style={{
                        background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.07)',
                        borderRadius: 14, padding: '1.25rem', position: 'relative', overflow: 'hidden',
                    }}>
                        <div style={{ position: 'absolute', top: 0, right: 0, width: 60, height: 60, background: `radial-gradient(circle at top right, ${s.color}20, transparent 70%)` }} />
                        <p style={{ fontSize: '0.68rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.5rem' }}>{s.icon} {s.label}</p>
                        <p style={{ fontSize: s.small ? '0.95rem' : '1.75rem', fontWeight: 800, color: s.color, lineHeight: 1.2 }}>{s.value}</p>
                    </div>
                ))}
            </div>

            {/* Score Trend */}
            {chartData.length > 0 && (
                <>
                    <h2 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>Score Trend</h2>
                    <div style={{ background: 'rgba(17,24,39,0.6)', border: '1px solid rgba(255,255,255,0.07)', borderRadius: 16, padding: '1.5rem', marginBottom: '1.5rem' }}>
                        <div style={{ height: 230 }}>
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={chartData}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                    <XAxis dataKey="name" stroke="#4B5563" tick={{ fill: '#6B7280', fontSize: 12 }} />
                                    <YAxis domain={[0, 10]} stroke="#4B5563" tick={{ fill: '#6B7280', fontSize: 12 }} />
                                    <Tooltip
                                        contentStyle={{ background: '#111827', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 10, color: '#F9FAFB' }}
                                        formatter={(v, n, p) => [`${v}/10`, p.payload.label || 'Session']}
                                    />
                                    <Line type="monotone" dataKey="score" stroke="#7C3AED" strokeWidth={2.5} dot={{ fill: '#7C3AED', r: 4 }} activeDot={{ r: 7, fill: '#9D6FF7' }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </>
            )}

            {/* Past Sessions */}
            <h2 style={{ fontSize: '0.72rem', fontWeight: 700, color: '#6B7280', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '0.75rem' }}>Past Sessions</h2>

            {loading ? (
                <div style={{ textAlign: 'center', padding: '3rem', color: '#6B7280' }}>
                    <div style={{ width: 32, height: 32, border: '3px solid rgba(124,58,237,0.15)', borderTopColor: '#7C3AED', borderRadius: '50%', animation: 'spin 0.8s linear infinite', margin: '0 auto 1rem' }} />
                    Loading sessions...
                </div>
            ) : reports?.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                    {reports.map(r => (
                        <div key={r._id}
                            onClick={() => navigate(r.sessionScore ? `/report/${r._id}` : `/analysis/${r._id}`)}
                            style={{
                                background: 'rgba(17,24,39,0.5)', border: '1px solid rgba(255,255,255,0.06)',
                                borderRadius: 12, padding: '1rem 1.25rem',
                                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                                cursor: 'pointer', transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(124,58,237,0.25)'; e.currentTarget.style.transform = 'translateX(4px)'; }}
                            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; e.currentTarget.style.transform = 'none'; }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(124,58,237,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem' }}>
                                    {r.sessionScore ? '🎯' : '📋'}
                                </div>
                                <div>
                                    <p style={{ fontWeight: 600, fontSize: '0.9rem', color: '#F1F5F9' }}>{r.title || 'Untitled Position'}</p>
                                    <p style={{ fontSize: '0.75rem', color: '#6B7280', marginTop: 2 }}>
                                        {new Date(r.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                    </p>
                                </div>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                {r.sessionScore ? (
                                    <span style={{
                                        background: r.sessionScore >= 7 ? 'rgba(16,185,129,0.12)' : 'rgba(239,68,68,0.12)',
                                        color: r.sessionScore >= 7 ? '#34D399' : '#F87171',
                                        padding: '4px 12px', borderRadius: 99, fontSize: '0.82rem', fontWeight: 700,
                                    }}>{r.sessionScore.toFixed(1)}/10</span>
                                ) : (
                                    <span style={{ background: 'rgba(124,58,237,0.12)', color: '#A78BFA', padding: '4px 12px', borderRadius: 99, fontSize: '0.82rem', fontWeight: 600 }}>
                                        {r.matchScore}% match
                                    </span>
                                )}
                                <span style={{ color: '#4B5563' }}>→</span>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div style={{ background: 'rgba(17,24,39,0.4)', border: '1.5px dashed rgba(255,255,255,0.08)', borderRadius: 16, padding: '3rem', textAlign: 'center' }}>
                    <p style={{ color: '#4B5563', fontSize: '0.9rem', marginBottom: '1.25rem' }}>No sessions yet. Generate your first interview plan!</p>
                    <button onClick={() => navigate('/dashboard')} style={{ background: 'linear-gradient(135deg,#7C3AED,#2563EB)', color: 'white', border: 'none', padding: '0.7rem 1.4rem', borderRadius: 10, fontWeight: 700, cursor: 'pointer' }}>
                        Get Started
                    </button>
                </div>
            )}
        </div>
    );
};

export default Profile;
