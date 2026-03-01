import React, { useRef } from 'react';
import './card.css';

export default function ImageCard({ title, price, reviews, category, image }) {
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
            className="product-card" 
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            <div className="product-image-slot floating-container">
                <span className="heart-icon">♡</span>
                <div className="floating-placeholder">
                    {image ? (
                        <img src={image} alt={title} className="product-img" />
                    ) : (
                        <div className="placeholder-x"></div>
                    )}
                </div>
            </div>
            
            <div className="product-details">
                <span className="cat-label">{category}</span>
                <h4>{title}</h4>
                <div className="rating-row">
                    <div>
                        <span className="stars">★★★★★</span>
                        <span className="rev-text"> {reviews} reviews</span>
                    </div>
                    <p className="price-tag">₱{price}</p>
                </div>
            </div>
        </div>
    );
}