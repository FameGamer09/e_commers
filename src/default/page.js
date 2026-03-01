import React, { useState } from 'react';
import initialData from './data.json';

import Navbar from './navbar';
import DataTable from '../components/data-table/datatable';

export default function GroceryPage() {
  const [products, setProducts] = useState(initialData);
  const [activePage, setActivePage] = useState('products');
  const [searchTerm, setSearchTerm] = useState("");

  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ backgroundColor: '#f1f5f9', minHeight: '100vh', width: '100%' }}>
      <Navbar activePage={activePage} setActivePage={setActivePage} />

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
        
        {activePage === 'home' && (
          <div>
            <h1 style={{fontSize: '1.5rem', fontWeight: '800'}}>Dashboard</h1>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap', marginTop: '20px' }}>
              <StatCard label="Revenue" value="₱124k" change="+12%" icon="💰" />
              <StatCard label="Orders" value="48" change="+5" icon="📦" />
              <StatCard label="Low Stock" value="12" change="Crit" color="#ef4444" icon="⚠️" />
            </div>
          </div>
        )}

        {activePage === 'products' && (
          <div style={whiteCard}>
            <div style={responsiveTableHeader}>
              <h2 style={{margin: '0 0 10px 0', fontSize: '1.1rem'}}>Inventory Management</h2>
              <div style={searchActionsMobile}>
                <input 
                  type="text" 
                  placeholder="Search..." 
                  onChange={(e) => setSearchTerm(e.target.value)}
                  style={responsiveSearch}
                />
                <button style={responsiveAddBtn}>+ Add</button>
              </div>
            </div>
            {/* Added container for horizontal table scrolling on small phones */}
            <div style={{ overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
              <DataTable items={filtered} onReorder={setProducts} selectedIds={[]} onSelectOne={()=>{}} onSelectAll={()=>{}} />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

const StatCard = ({ label, value, change, icon, color = '#3b82f6' }) => (
  <div style={{ backgroundColor: 'white', padding: '20px', borderRadius: '12px', flex: '1 1 200px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' }}>
    <div style={{ display: 'flex', justifyContent: 'space-between' }}><span style={{fontSize: '1.2rem'}}>{icon}</span><span style={{fontSize: '0.75rem', fontWeight: '700', color}}>{change}</span></div>
    <div style={{fontSize: '0.8rem', color: '#64748b', fontWeight: '600', marginTop: '5px'}}>{label}</div>
    <div style={{fontSize: '1.4rem', fontWeight: '800', color: '#1e293b'}}>{value}</div>
  </div>
);

const whiteCard = { backgroundColor: 'white', padding: '15px', borderRadius: '16px', boxShadow: '0 1px 3px rgba(0,0,0,0.1)' };
const responsiveTableHeader = { display: 'flex', flexDirection: 'column', marginBottom: '15px' }; // Stacks on mobile
const searchActionsMobile = { display: 'flex', gap: '8px', width: '100%' };
const responsiveSearch = { flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '14px' };
const responsiveAddBtn = { padding: '10px 15px', backgroundColor: '#1e293b', color: 'white', borderRadius: '8px', border: 'none', fontWeight: '600' };