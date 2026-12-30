'use client';

import React from 'react';

function Navbar() {
  return (
    <nav style={{ padding: '16px', background: '#0f172a', color: '#fff', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
      <h1 style={{ margin: 0, fontSize: '1.25rem' }}>Totalizer.com</h1>
      <div>Dashboard</div>
    </nav>
  );
}

function Dashboard() {
  return (
    <div style={{ padding: '24px', fontFamily: 'sans-serif' }}>
      <h2>Water Totalizer & Monitoring System</h2>
      <p>Real-time data visualization and sensor monitoring dashboard.</p>
    </div>
  );
}

export default function Home() {
  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc' }}>
      <Navbar />
      <Dashboard />
    </div>
  );
}
