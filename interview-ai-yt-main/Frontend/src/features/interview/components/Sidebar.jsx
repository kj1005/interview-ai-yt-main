import React, { useState, useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../../auth/hooks/useAuth';
import { InterviewContext } from '../interview.context';
import './Sidebar.scss';

const Sidebar = () => {
    const { user, handleLogout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [collapsed, setCollapsed] = useState(false);
    const [sessionsOpen, setSessionsOpen] = useState(true);

    const context = useContext(InterviewContext);
    const reports = context?.reports || [];

    const onLogout = async () => {
        await handleLogout();
        navigate('/');
    };

    const isActive = (path) => location.pathname === path;

    return (
        <aside className={`sidebar ${collapsed ? 'sidebar--collapsed' : ''}`}>
            {/* Logo */}
            <div className="sidebar__logo">
                <Link to="/" className="logo-link">
                    <div className="logo-icon">A</div>
                    {!collapsed && <span className="logo-text">Ace<span className="logo-accent">Prep</span></span>}
                </Link>
                <button className="sidebar__toggle" onClick={() => setCollapsed(!collapsed)}>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        {collapsed
                            ? <polyline points="9 18 15 12 9 6"/>
                            : <polyline points="15 18 9 12 15 6"/>}
                    </svg>
                </button>
            </div>

            {/* Nav */}
            <nav className="sidebar__nav">
                {/* New Interview */}
                <div
                    className={`sidebar__item ${isActive('/dashboard') ? 'sidebar__item--active' : ''}`}
                    onClick={() => navigate('/dashboard')}
                    title={collapsed ? 'New Interview' : ''}
                >
                    <span className="sidebar__item-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/>
                        </svg>
                    </span>
                    {!collapsed && <span className="sidebar__item-label">New Interview</span>}
                    {isActive('/dashboard') && <span className="sidebar__item-glow"/>}
                </div>

                {/* Profile */}
                <div
                    className={`sidebar__item ${isActive('/profile') ? 'sidebar__item--active' : ''}`}
                    onClick={() => navigate('/profile')}
                    title={collapsed ? 'Profile' : ''}
                >
                    <span className="sidebar__item-icon">
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>
                        </svg>
                    </span>
                    {!collapsed && <span className="sidebar__item-label">Profile</span>}
                    {isActive('/profile') && <span className="sidebar__item-glow"/>}
                </div>

                {/* Recent Sessions */}
                {!collapsed && reports.length > 0 && (
                    <div className="sidebar__sessions">
                        <button
                            className="sidebar__sessions-header"
                            onClick={() => setSessionsOpen(o => !o)}
                        >
                            <span>Recent Sessions</span>
                            <svg
                                width="12" height="12" viewBox="0 0 24 24" fill="none"
                                stroke="currentColor" strokeWidth="2.5"
                                style={{ transform: sessionsOpen ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}
                            >
                                <polyline points="9 18 15 12 9 6"/>
                            </svg>
                        </button>

                        {sessionsOpen && (
                            <div className="sidebar__sessions-list">
                                {reports.slice(0, 6).map(report => {
                                    const path = report.sessionScore ? `/report/${report._id}` : `/analysis/${report._id}`;
                                    const active = location.pathname === path;
                                    return (
                                        <div
                                            key={report._id}
                                            className={`sidebar__session-item ${active ? 'sidebar__session-item--active' : ''}`}
                                            onClick={() => navigate(path)}
                                            title={report.title || 'Untitled Position'}
                                        >
                                            <span className="sidebar__session-dot">
                                                {report.sessionScore ? '🎯' : '📋'}
                                            </span>
                                            <div className="sidebar__session-info">
                                                <p className="sidebar__session-title">{report.title || 'Untitled Position'}</p>
                                                {report.sessionScore && (
                                                    <p className="sidebar__session-score">{report.sessionScore.toFixed(1)}/10</p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                )}

                {/* Collapsed: sessions icon */}
                {collapsed && reports.length > 0 && (
                    <div
                        className="sidebar__item"
                        onClick={() => navigate('/profile')}
                        title="Recent Sessions"
                    >
                        <span className="sidebar__item-icon">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                                <polyline points="14 2 14 8 20 8"/>
                            </svg>
                        </span>
                    </div>
                )}
            </nav>

            {/* Bottom - User */}
            <div className="sidebar__footer">
                <div className="sidebar__user" title={collapsed ? user?.username : ''}>
                    <div className="sidebar__avatar">
                        {user?.username?.charAt(0).toUpperCase()}
                    </div>
                    {!collapsed && (
                        <div className="sidebar__user-info">
                            <p className="sidebar__user-name">{user?.username}</p>
                            <p className="sidebar__user-role">Candidate</p>
                        </div>
                    )}
                    {!collapsed && (
                        <button className="sidebar__logout" onClick={onLogout} title="Logout">
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
                                <polyline points="16 17 21 12 16 7"/>
                                <line x1="21" y1="12" x2="9" y2="12"/>
                            </svg>
                        </button>
                    )}
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
