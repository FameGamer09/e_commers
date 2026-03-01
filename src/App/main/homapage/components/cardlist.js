import React from 'react';
import ImageCard from '../../../../Component/ui/card';


export default function CardList() {
    const products = [
        { id: 1, title: "Classic Hoodie", price: "1,500", reviews: "3k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400" },
        { id: 2, title: "Graphic T-Shirt", price: "750", reviews: "2k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400" },
        { id: 3, title: "Denim Jacket", price: "2,200", reviews: "2.3k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=400" },
        { id: 4, title: "Varsity Jacket", price: "1,800", reviews: "3k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400" },
        { id: 5, title: "Cotton Polo", price: "950", reviews: "3k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1586363104862-3a5e2ab60d99?w=400" },
        { id: 6, title: "Red Summer Dress", price: "1,200", reviews: "3k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1549062572-544a64fb0c56?w=400" },
        { id: 7, title: "Formal Blazer", price: "3,500", reviews: "3k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400" },
        { id: 8, title: "Casual Sherwani", price: "4,200", reviews: "3k+", cat: "Dresses", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=400" }
    ];

    return (
        <section className="trendy-section">
            <h2 className="section-title">OUR TRENDY PRODUCTS</h2>
            
            <div className="filter-tabs">
                <button className="tab-item active">ALL</button>
                <button className="tab-item">NEW ARRIVALS</button>
                <button className="tab-item">BEST SELLER</button>
                <button className="tab-item">TOP RATED</button>
            </div>

            <div className="trendy-grid">
                {products.map(p => (
                    <ImageCard 
                        key={p.id} 
                        title={p.title} 
                        price={p.price} 
                        reviews={p.reviews} 
                        category={p.cat} 
                        image={p.img} 
                    />
                ))}
            </div>

            <button className="view-more-btn">VIEW MORE</button>
        </section>
    );
}