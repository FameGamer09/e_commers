import React from 'react';
import './hero.css';

export default function HeroUI() {
    return (
        <section className="hero-section">
            {/* Left Sidebar: Social Media & Follow Text */}
            <div className="hero-sidebar">
                <div className="social-icons">
    <a href="#!" aria-label="Facebook">f</a>
    <a href="#!" aria-label="LinkedIn">in</a>
    <a href="#!" aria-label="Pinterest">p</a>
</div>
                <div className="vertical-text">FOLLOW US</div>
            </div>

            {/* Center Content: Text & Button */}
            <div className="hero-main-content">
                <div className="hero-tagline">
                    <span className="horizontal-line"></span>
                    <span>NEW TREND</span>
                </div>
                <h1 className="hero-heading">
                    SUMMER <br /> COLLECTION
                </h1>
                <button className="hero-cta-button">SHOP NOW</button>
                
                {/* Slider Pagination */}
                <div className="hero-pagination">
                    <span className="dot-outer">
                        <span className="dot-inner"></span>
                    </span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                    <span className="dot"></span>
                </div>
            </div>

            {/* Right Side: Large Image Placeholder */}
            <div className="hero-image-area">
                <div className="hero-placeholder-box">
                    <div className="placeholder-x"></div>
                </div>
            </div>
        </section>
    );
}