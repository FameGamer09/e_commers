import React from 'react';
import CollectionUI from '../../../../Component/ui/collectionGrid';


export default function Collection() {
    const collectionData = {
        women: { 
            title: "Women Collection", 
            btnText: "Shop Now",
            img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800" 
        },
        men: { 
            title: "Men Collection", 
            btnText: "Shop Now",
            img: "https://images.unsplash.com/photo-1488161628813-04466f872be2?auto=format&fit=crop&q=80&w=600"
        },
        kids: { 
            title: "Kids Collection", 
            btnText: "Shop Now",
            img: "https://images.unsplash.com/photo-1514090458221-65bb69cf63e6?auto=format&fit=crop&q=80&w=600"
        },
        gifts: { 
            title: "Gift Cards", 
            btnText: "Purchase" 
            // Ang gift card ay pwedeng manatiling solid color o pattern
        }
    };

    return <CollectionUI collections={collectionData} />;
}