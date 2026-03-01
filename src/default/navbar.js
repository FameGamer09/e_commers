import React from 'react';

export default function Navbar({ activePage, setActivePage }) {
  const navItems = [
    { id: 'home', label: 'Dashboard' },
    { id: 'products', label: 'Inventory' },
    { id: 'details', label: 'Analytics' }
  ];

  return (
    <nav style={navStyle}>
      <div style={navInner}>
        <div style={logoStyle}>GROCERY<span style={{color: '#3b82f6'}}>PRO</span></div>
        
        {/* Scrollable links container for mobile */}
        <div style={linkContainerStyle}>
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                ...linkStyle,
                color: activePage === item.id ? '#3b82f6' : '#64748b',
                backgroundColor: activePage === item.id ? '#eff6ff' : 'transparent',
              }}
            >
              {item.label}
              {activePage === item.id && <div style={activeIndicator} />}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

const navStyle = { backgroundColor: 'white', borderBottom: '1px solid #e2e8f0', position: 'sticky', top: 0, zIndex: 1000, width: '100%' };
const navInner = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', maxWidth: '1200px', margin: '0 auto', padding: '0 15px', height: '70px', flexWrap: 'nowrap' };
const logoStyle = { fontSize: '1.2rem', fontWeight: '800', letterSpacing: '-0.5px', color: '#1e293b', flexShrink: 0 };
const linkContainerStyle = { display: 'flex', gap: '4px', alignItems: 'center', overflowX: 'auto', msOverflowStyle: 'none', scrollbarWidth: 'none', paddingLeft: '10px' };
const linkStyle = { position: 'relative', border: 'none', fontSize: '0.85rem', fontWeight: '600', cursor: 'pointer', padding: '8px 15px', borderRadius: '8px', transition: 'all 0.3s ease', whiteSpace: 'nowrap' };
const activeIndicator = { position: 'absolute', bottom: '0', left: '20%', right: '20%', height: '3px', backgroundColor: '#3b82f6', borderRadius: '10px 10px 0 0' };