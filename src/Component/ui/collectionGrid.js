import React from 'react';
import './collection.css';

export default function CollectionUI({ collections }) {
    return (
        <section className="collection-grid">
            {/* WOMEN - LARGE TALL BOX */}
            <div className="collection-item large-card">
                <div className="collection-text">
                    <h2>{collections.women.title}</h2>
                    <button className="collection-btn">Shop Now</button>
                </div>
                <img src={collections.women.img} className="collection-img" alt="Women" />
            </div>

            {/* MEN - TOP RIGHT BOX */}
            <div className="collection-item horizontal-card">
                <div className="collection-text">
                    <h2>{collections.men.title}</h2>
                    <button className="collection-btn">Shop Now</button>
                </div>
                <img src={collections.men.img} className="collection-img" alt="Men" />
            </div>

            {/* KIDS - BOTTOM RIGHT BOX */}
            <div className="collection-item square-card">
                <div className="collection-text">
                    <h2>{collections.kids.title}</h2>
                    <button className="collection-btn">Shop Now</button>
                </div>
                <img src={collections.kids.img} className="collection-img" alt="Kids" />
            </div>
        </section>
    );
}