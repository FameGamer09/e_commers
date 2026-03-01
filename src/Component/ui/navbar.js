import React from 'react';
import './navbar.css';

export default function NavbarUI({ links }) {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                {/* Left: Logo */}
                <div className="nav-logo">
                    <div className="logo-placeholder"></div>
                </div>

                {/* Center: Navigation Links */}
                <ul className="nav-menu">
                    {links.map((link, index) => (
                        <li key={index}>
                            <a href={link.href}>{link.label}</a>
                        </li>
                    ))}
                </ul>

                {/* Right: Utility Icons */}
                <div className="nav-icons">
                    <button className="icon-btn">🔍</button>
                    <button className="icon-btn">👤</button>
                    <button className="icon-btn">♡</button>
                    <button className="icon-btn cart-btn">
                        👜 <span className="cart-count">2</span>
                    </button>
                    <button className="icon-btn mobile-menu">☰</button>
                </div>
            </div>
        </nav>
    );
}