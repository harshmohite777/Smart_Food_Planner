import React, { useState } from 'react';
import { PanelLeft, X } from 'lucide-react';
import Sidebar from './Sidebar';

const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-wrapper">
      {/* Mobile Sidebar Bar */}
      <div className="sidebar-mobile-bar">
        <button
          type="button"
          onClick={() => setSidebarOpen((prev) => !prev)}
          className="btn btn-secondary btn-sm"
          aria-expanded={sidebarOpen}
          aria-label="Toggle dashboard navigation"
        >
          {sidebarOpen ? <X size={16} /> : <PanelLeft size={16} />}
          <span>{sidebarOpen ? 'Close Menu' : 'Dashboard Menu'}</span>
        </button>
        <span style={{ fontSize: '0.78rem', fontWeight: 600, color: 'var(--text-muted)' }}>
          NourishLink Portal
        </span>
      </div>

      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <main className="dashboard-main animate-fade-in">
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>{children}</div>
      </main>
    </div>
  );
};

export default DashboardLayout;
