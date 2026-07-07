import React from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../../auth/hooks/useAuth';
import Navbar from '../components/Navbar';
import '../style/landing.scss';

const LandingPage = () => {
    const navigate = useNavigate();
    const { user } = useAuth();

    return (
        <div className="landing-page">
            <Navbar />
            {/* 1. HERO SECTION */}
            <section className="hero">
                <div className="hero__content">
                    <h1>
                        Crack Your Next Interview <br />
                        <span className="text-gradient">with AI</span>
                    </h1>
                    <p>
                        Practice real interview questions, get instant AI feedback, and track your improvement to land your dream job.
                    </p>
                    <div className="hero__actions">
                        <button 
                            className="btn btn--primary"
                            onClick={() => user ? navigate('/dashboard') : navigate('/register')}
                        >
                            {user ? 'Go to Dashboard' : 'Start Practicing'}
                        </button>
                        <button 
                            className="btn btn--secondary"
                            onClick={() => user ? navigate('/dashboard') : navigate('/login')}
                        >
                            {user ? 'New Interview Plan' : 'Generate Interview Plan'}
                        </button>
                    </div>
                </div>
            </section>

            {/* 2. FEATURES SECTION */}
            <section className="features">
                <h2>Why choose our platform?</h2>
                <div className="features__grid">
                    {/* Card 1 */}
                    <div className="features__card">
                        <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line><line x1="16" y1="17" x2="8" y2="17"></line><polyline points="10 9 9 9 8 9"></polyline></svg>
                        </div>
                        <h3>AI Resume & JD Analysis</h3>
                        <p>We analyze your resume against the job description to identify skill gaps and tailor the interview.</p>
                    </div>

                    {/* Card 2 */}
                    <div className="features__card">
                        <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>
                        </div>
                        <h3>Personalized Questions</h3>
                        <p>Get technical and behavioral questions specifically generated for your target role and experience.</p>
                    </div>

                    {/* Card 3 */}
                    <div className="features__card">
                        <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                        </div>
                        <h3>Real-time AI Feedback</h3>
                        <p>Receive instant, actionable feedback on your answers to help you improve continuously.</p>
                    </div>

                    {/* Card 4 */}
                    <div className="features__card">
                        <div className="icon">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline></svg>
                        </div>
                        <h3>Performance Tracking</h3>
                        <p>Monitor your match score and track your progress over time with our comprehensive dashboard.</p>
                    </div>
                </div>
            </section>

            {/* 3. HOW IT WORKS SECTION */}
            <section className="how-it-works">
                <h2>How It Works</h2>
                <div className="how-it-works__steps">
                    <div className="how-it-works__step">
                        <div className="step-number">1</div>
                        <h3>Upload & Target</h3>
                        <p>Upload your resume and enter the target job description to build context.</p>
                    </div>
                    <div className="how-it-works__step">
                        <div className="step-number">2</div>
                        <h3>Practice</h3>
                        <p>Answer AI-generated interview questions tailored to your exact scenario.</p>
                    </div>
                    <div className="how-it-works__step">
                        <div className="step-number">3</div>
                        <h3>Improve</h3>
                        <p>Review AI feedback, identify weak points, and refine your approach.</p>
                    </div>
                </div>
            </section>

            {/* 4. PREVIEW SECTION */}
            <section className="preview">
                <h2>Experience the Platform</h2>
                <div className="preview__mockup">
                    {/* Mock Dashboard */}
                    <div className="mock-window">
                        <div className="mock-header">
                            <div className="dot"></div>
                            <div className="dot"></div>
                            <div className="dot"></div>
                        </div>
                        <div className="mock-body">
                            <div className="mock-line medium"></div>
                            <div className="mock-box"></div>
                            <div className="mock-line long"></div>
                            <div className="mock-line short"></div>
                            <div className="mock-line medium"></div>
                        </div>
                    </div>

                    {/* Mock Interview Screen */}
                    <div className="mock-window">
                        <div className="mock-header">
                            <div className="dot"></div>
                            <div className="dot"></div>
                            <div className="dot"></div>
                        </div>
                        <div className="mock-body">
                            <div className="mock-line long"></div>
                            <div className="mock-line medium"></div>
                            <div className="mock-box" style={{height: '100px'}}></div>
                            <div style={{display: 'flex', gap: '10px', marginTop: '1rem'}}>
                                <div className="mock-line short" style={{width: '30%', height: '30px', borderRadius: '15px'}}></div>
                                <div className="mock-line short" style={{width: '20%', height: '30px', borderRadius: '15px', background: 'rgba(139, 92, 246, 0.5)'}}></div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 5. FINAL CTA SECTION */}
            <section className="cta">
                <div className="cta__content">
                    <h2>Start Your Interview Prep Today</h2>
                    <button 
                        className="btn btn--primary"
                        style={{fontSize: '1.125rem', padding: '1rem 2rem'}}
                        onClick={() => user ? navigate('/dashboard') : navigate('/register')}
                    >
                        {user ? 'Go to Dashboard' : 'Get Started for Free'}
                    </button>
                </div>
            </section>

            {/* 6. FOOTER */}
            <footer className="footer">
                <div className="logo">
                    Ace<span className="text-gradient">Prep</span>
                </div>
                <div className="footer__links">
                    <a href="#about">About</a>
                    <a href="#contact">Contact</a>
                    <a href="#privacy">Privacy</a>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
