import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router';
import { useAuth } from '../../auth/hooks/useAuth';
import './Navbar.scss';

const Navbar = () => {
    const { user, handleLogout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [dropdownOpen, setDropdownOpen] = useState(false);

    const onLogout = async () => {
        await handleLogout();
        navigate('/');
    };

    return (
        <nav className="navbar">
            <div className="navbar__container">
                <div className="navbar__left">
                    <Link to="/" className="navbar__logo">
                        Ace<span className="text-gradient">Prep</span>
                    </Link>
                    {user && (
                        <div className="navbar__links">
                            <Link to="/dashboard" className={`navbar__link ${location.pathname === '/dashboard' ? 'active' : ''}`}>Dashboard</Link>
                            <Link to="/profile" className={`navbar__link ${location.pathname === '/profile' ? 'active' : ''}`}>My Profile</Link>
                        </div>
                    )}
                </div>

                {user ? (
                    <div className="navbar__right">
                        <div className="navbar__profile">
                            <button 
                                className="navbar__avatar" 
                                onClick={() => setDropdownOpen(!dropdownOpen)}
                            >
                                {user.username ? user.username.charAt(0).toUpperCase() : 'U'}
                            </button>
                            {dropdownOpen && (
                                <div className="navbar__dropdown">
                                    <div className="dropdown-header">
                                        <p className="dropdown-name">{user.username}</p>
                                        <p className="dropdown-email">{user.email}</p>
                                    </div>
                                    <hr />
                                    <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>Profile</Link>
                                    <button onClick={onLogout} className="dropdown-item logout">Logout</button>
                                </div>
                            )}
                        </div>
                    </div>
                ) : (
                    <div className="navbar__right">
                        <Link to="/login" className="btn btn--secondary" style={{ padding: '0.5rem 1rem' }}>Login</Link>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
