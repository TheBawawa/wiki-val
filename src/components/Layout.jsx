import React from 'react';
import Navbar from './Navbar';

const Layout = ({ children, onNavigate, currentPage }) => {
  return (
    <div className="layout">
      <Navbar onNavigate={onNavigate} currentPage={currentPage} />
      <main className="content">
        {children}
      </main>
      <footer>
        <p>WikiVal Project © 2026 Ana Paredes. All Riot Games assets are used with permission and remain the property of Riot Games.</p>
      </footer>
    </div>
  );
};

export default Layout;
