import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';

const LandingPage = () => {
    return (
        <div className="landing-page">
            <Navbar />

            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <h1 className="hero-title">
                        The Ultimate <span className="gradient-text">Movie Database</span> API
                    </h1>
                    <p className="hero-subtitle">
                        Access thousands of movies, detailed metadata, and rich media content with our
                        blazing fast, secure, and developer-friendly Open API.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/register" className="btn-primary btn-lg">Get Started Free</Link>
                        <Link to="/docs" className="btn-secondary btn-lg">Read Documentation</Link>
                    </div>
                </div>

                {/* Abstract Background Element */}
                <div className="hero-glow"></div>
            </section>

            {/* Features Grid */}
            <section className="features container">
                <div className="section-header center">
                    <h2>Why Choose Movie List API?</h2>
                </div>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🚀</div>
                        <h3>Blazing Fast</h3>
                        <p>Optimized responses with low latency. Built for high-performance applications.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🔒</div>
                        <h3>Secure by default</h3>
                        <p>Enterprise-grade security with API Key authentication and rate limiting.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📚</div>
                        <h3>Well Documented</h3>
                        <p>Comprehensive documentation and interactive playground to test endpoints instantly.</p>
                    </div>
                </div>
            </section>

            {/* Code Preview Section */}
            <section className="code-preview container">
                <div className="code-window">
                    <div className="window-header">
                        <div className="dot red"></div>
                        <div className="dot yellow"></div>
                        <div className="dot green"></div>
                    </div>
                    <pre className="code-content">
                        <code><span className="comment"># Fetch movie data simple as that</span>
                            GET <span className="string">/api/titles?title=Inception</span>
                            <span className="header">x-api-key</span>: <span className="value">your_api_key</span>

                            <span className="comment"># Response</span>
                            {`{
  "success": true,
  "data": [
    {
      "title": "Inception (2010)",
      "rating": 8.8
    }
  ]
}`}</code>
                    </pre>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} Movie List API. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
