import React from 'react';
import './footer.css';

export default function FooterCard({ title, links, isNewsletter, isBranding, brandDesc }) {
    if (isBranding) {
        return (
            <div className="footer-column branding">
                <h2 className="footer-logo">TREND<span>X</span></h2>
                <p className="footer-description">{brandDesc}</p>
                <div className="social-dots">
                    <span className="dot">f</span>
                    <span className="dot">ig</span>
                    <span className="dot">tw</span>
                    <span className="dot">yt</span>
                </div>
            </div>
        );
    }

    if (isNewsletter) {
        return (
            <div className="footer-column newsletter">
                <h4 className="footer-title">NEWSLETTER</h4>
                <p className="footer-description">Maging una sa aming mga promos!</p>
                <div className="subscribe-box">
                    <input type="email" placeholder="Enter your email" />
                    <button className="sub-btn">GO</button>
                </div>
            </div>
        );
    }

    return (
        <div className="footer-column">
            <h4 className="footer-title">{title}</h4>
            <ul className="footer-links">
                {links.map((link, idx) => (
                    <li key={idx} className="footer-link-item">
                        <a href="#!">{link}</a>
                    </li>
                ))}
            </ul>
        </div>
    );
}