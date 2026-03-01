import React from 'react';
import NavbarUI from '../../../../Component/ui/navbar';


export default function Navbar() {
    const navLinks = [
        { label: 'HOME', href: '/' },
        { label: 'SHOP', href: '/shop' },
        { label: 'BLOG', href: '/blog' },
        { label: 'PAGES', href: '/pages' },
        { label: 'ABOUT', href: '/about' },
        { label: 'CONTACT', href: '/contact' }
    ];

    return <NavbarUI links={navLinks} />;
}