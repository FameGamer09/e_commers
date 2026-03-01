import React from 'react';
import Navbar from './components/navbar';
import Hero from './components/hero';
import Collection from './components/collection';
import CardList from './components/cardlist';
import DealList from './components/dealList';
import Footer from './components/footer';

export default function HomePage(){
    return (
        <div>
            <Navbar />
            <Hero />
            <Collection />
            <CardList />
            <DealList />
            <Footer />
            
        </div>
    );
}