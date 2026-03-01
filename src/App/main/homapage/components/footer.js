import React from 'react';
import FooterCard from '../../../../Component/ui/footerCard';


export default function Footer() {
    return (
        <footer className="main-footer">
            <div className="footer-container">
                {/* Branding Section */}
                <FooterCard
                    isBranding={true} 
                    brandDesc="Ang iyong tanging destinasyon para sa pinakabagong fashion trends. Quality products na abot-kaya para sa lahat."
                />
                
                {/* Shopping Categories */}
                <FooterCard 
                    title="SHOPPING" 
                    links={["Men's Fashion", "Women's Fashion", "Kids Corner", "Accessories", "New Arrivals"]} 
                />
                
                {/* Customer Support */}
                <FooterCard 
                    title="CUSTOMER SERVICE" 
                    links={["Contact Us", "Track Your Order", "Shipping Info", "Return & Refund", "FAQs"]} 
                />
                
                {/* About Company */}
                <FooterCard 
                    title="OUR COMPANY" 
                    links={["About TrendX", "Our Stories", "Sustainability", "Careers", "Terms of Service"]} 
                />
                
                {/* Newsletter & Payments */}
                <FooterCard isNewsletter={true} />
            </div>
            
            <div className="footer-bottom">
                <p>© 2024 TrendX Clothing. All Rights Reserved. Designed with ❤️ in the Philippines.</p>
            </div>
        </footer>
    );
}