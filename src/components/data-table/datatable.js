import React, { useState } from 'react';
import { Reorder } from 'framer-motion';

export default function DataTable({ items, onReorder, selectedIds, onSelectOne, onSelectAll }) {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [detailItem, setDetailItem] = useState(null);

  // Pagination Logic
  const startIndex = (page - 1) * rowsPerPage;
  const currentItems = items.slice(startIndex, startIndex + rowsPerPage);
  const totalPages = Math.ceil(items.length / rowsPerPage) || 1;

  return (
    <div style={{ backgroundColor: 'white', borderRadius: '12px', border: '1px solid #e2e8f0', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
        <thead style={{ backgroundColor: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
          <tr>
            <th style={cellStyle}>
              <input 
                type="checkbox" 
                onChange={onSelectAll} 
                checked={selectedIds.length === items.length && items.length > 0} 
              />
            </th>
            <th style={cellStyle}>Product Name</th>
            <th style={cellStyle}>Category</th>
            <th style={cellStyle}>Price</th>
            <th style={cellStyle}>Discount</th>
            <th style={cellStyle}>Status</th>
          </tr>
        </thead>
        
        <Reorder.Group as="tbody" axis="y" values={items} onReorder={onReorder}>
          {currentItems.map((item) => (
            <Reorder.Item 
              key={item.id} 
              value={item} 
              as="tr" 
              onClick={() => setDetailItem(item)}
              style={{ borderBottom: '1px solid #f1f5f9', cursor: 'pointer', background: 'white' }}
              whileDrag={{ backgroundColor: "#f8fafc", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
            >
              {/* Drag Handle & Checkbox */}
              <td style={cellStyle} onClick={(e) => e.stopPropagation()}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <span style={{ color: '#cbd5e1', cursor: 'grab', fontSize: '1.2rem' }}>⠿</span>
                  <input 
                    type="checkbox" 
                    checked={selectedIds.includes(item.id)} 
                    onChange={() => onSelectOne(item.id)} 
                  />
                </div>
              </td>

              {/* Data Columns */}
              <td style={{ ...cellStyle, fontWeight: '500', color: '#1e293b' }}>{item.name}</td>
              <td style={cellStyle}>
                <span style={badgeStyle}>{item.category}</span>
              </td>
              <td style={{ ...cellStyle, fontWeight: '600' }}>
                ₱{item.price ? item.price.toLocaleString() : '0'}
              </td>
              
              {/* Discount Column */}
              <td style={cellStyle}>
                {item.discount > 0 ? (
                  <span style={{ color: '#ef4444', fontWeight: 'bold' }}>-{item.discount}% Off</span>
                ) : (
                  <span style={{ color: '#94a3b8' }}>No Discount</span>
                )}
              </td>

              {/* Status Column */}
              <td style={cellStyle}>
                <StatusBadge status={item.status} />
              </td>
            </Reorder.Item>
          ))}
        </Reorder.Group>
      </table>

      {/* Footer / Pagination */}
      <div style={footerStyle}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          Rows per page: 
          <select 
            value={rowsPerPage} 
            onChange={(e) => {setRowsPerPage(Number(e.target.value)); setPage(1);}}
            style={{ border: 'none', background: 'none', fontWeight: '600', cursor: 'pointer' }}
          >
            <option value={10}>10</option>
            <option value={20}>20</option>
            <option value={50}>50</option>
          </select>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          Page {page} of {totalPages}
          <div style={{ display: 'flex', gap: '4px' }}>
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} style={navBtn}>‹</button>
            <button disabled={page >= totalPages} onClick={() => setPage(p => p + 1)} style={navBtn}>›</button>
          </div>
        </div>
      </div>

      {/* Details Modal */}
      {detailItem && (
        <div style={overlayStyle} onClick={() => setDetailItem(null)}>
          <div style={modalStyle} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginTop: 0, color: '#1e293b' }}>{detailItem.name}</h2>
            <hr style={{ border: 'none', borderTop: '1px solid #e2e8f0', margin: '15px 0' }} />
            <p><strong>Category:</strong> {detailItem.category}</p>
            <p><strong>Price:</strong> ₱{detailItem.price?.toLocaleString()}</p>
            {detailItem.discount > 0 && <p><strong>Discount:</strong> {detailItem.discount}%</p>}
            <p><strong>Status:</strong> {detailItem.status}</p>
            <p><strong>Description:</strong> {detailItem.description || 'No description provided.'}</p>
            <button onClick={() => setDetailItem(null)} style={closeBtn}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}

// Styling Helper Components
const StatusBadge = ({ status }) => {
  const isDone = status === "Done";
  return (
    <span style={{
      padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: '500', display: 'inline-flex', alignItems: 'center', gap: '6px',
      backgroundColor: isDone ? '#ecfdf5' : '#fff7ed', color: isDone ? '#059669' : '#d97706', border: `1px solid ${isDone ? '#bbf7d0' : '#fed7aa'}`
    }}>
      <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: isDone ? '#10b981' : '#f59e0b' }} />
      {status}
    </span>
  );
};

// Styles
const cellStyle = { padding: '16px' };
const badgeStyle = { padding: '4px 8px', borderRadius: '6px', backgroundColor: '#f1f5f9', color: '#475569', fontSize: '0.75rem' };
const footerStyle = { padding: '12px 24px', display: 'flex', justifyContent: 'flex-end', gap: '32px', fontSize: '0.85rem', color: '#64748b', borderTop: '1px solid #e2e8f0' };
const navBtn = { background: 'white', border: '1px solid #e2e8f0', borderRadius: '4px', cursor: 'pointer', padding: '2px 10px' };
const overlayStyle = { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 };
const modalStyle = { background: 'white', padding: '30px', borderRadius: '16px', width: '400px', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' };
const closeBtn = { width: '100%', padding: '10px', background: '#3b82f6', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer', marginTop: '20px', fontWeight: '600' };