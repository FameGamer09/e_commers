import React from 'react';
import DealCard from '../../../../Component/ui/dealCard';


export default function DealList() {
    const detailDeals = [
        { title: "50% OFF", description: "On Summer Shirts", hasPlaceholder: true },
        { title: "BUY 1 GET 1", description: "On All Denim", hasPlaceholder: true },
        { title: "FLAT 30%", description: "On Formal Wear", hasPlaceholder: true }
    ];

    return (
        <section className="deal-section-wrapper">
            {/* Top Row: Main Deal Banner */}
            <div className="banner-row">
                <DealCard 
                    isBanner={true}
                    title="DEAL OF THE WEEK"
                    description="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit tellus, luctus nec ullamcorper mattis, pulvinar dapibus leo."
                    hasPlaceholder={true}
                />
            </div>

            {/* Bottom Row: Details of Discount */}
            <h4 className="details-heading">DETAILS OF DISCOUNT OF CLOTHS</h4>
            <div className="details-grid">
                {detailDeals.map((deal, index) => (
                    <DealCard key={index} {...deal} />
                ))}
            </div>
        </section>
    );
}