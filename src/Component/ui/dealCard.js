import React, { useRef } from 'react';
import './deal.css';

export default function DealCard({ title, description, image, isBanner, hasPlaceholder }) {
    const cardRef = useRef(null);

    const handleMouseMove = (e) => {
        const card = cardRef.current;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.setProperty('--x', x);
        card.style.setProperty('--y', y);
    };

    const handleMouseLeave = () => {
        const card = cardRef.current;
        card.style.setProperty('--x', 0);
        card.style.setProperty('--y', 0);
    };

    return (
        <div 
            className={`deal-card ${isBanner ? 'main-banner' : 'detail-box'}`}
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="deal-content">
                {isBanner && <div className="accent-line"></div>}
                <h3>{title}</h3>
                {description && <p className="deal-desc">{description}</p>}
                <button className="deal-btn">{isBanner ? "SHOP NOW" : "VIEW"}</button>
            </div>

            <div className="deal-image-area">
                <div className="floating-element">
                    {hasPlaceholder ? (
                        <div className="placeholder-x"></div>
                    ) : (
                        <img src={image} alt={title} className="deal-img" />
                    )}
                </div>
            </div>
        </div>
    );
}