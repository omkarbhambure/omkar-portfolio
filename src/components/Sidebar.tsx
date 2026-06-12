"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', href: '/' },
    { id: 'about', label: 'About', href: '/about' },
    { id: 'experience', label: 'Experience', href: '/experience' },
    { id: 'portfolio', label: 'Selected Projects', href: '/projects' },
    { id: 'chat', label: 'Digital Twin', href: '/chat' }
  ];

  return (
    <aside className="sidebar glass-panel" style={{ borderRadius: 0, borderTop: 'none', borderBottom: 'none', borderLeft: 'none' }}>
      <div style={{ fontWeight: 800, fontSize: '1.5rem', letterSpacing: '-0.02em', marginBottom: '2rem' }}>
        <Link href="/" className="text-gradient">Omkar B.</Link>
      </div>
      
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '1rem', fontWeight: 600 }}>
        Executive Summary
      </div>
      
      <nav className="sidebar-nav" style={{ marginTop: 0 }}>
        {navItems.map(item => {
          const isActive = pathname === item.href || (pathname === '/' && item.href === '/');
          return (
            <Link 
              key={item.id}
              href={item.href}
              className={`sidebar-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div style={{ marginTop: 'auto', paddingTop: '2rem', borderTop: '1px solid var(--border-color)', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
        <p>AI Software Engineer</p>
        <p>San Francisco Bay Area, CA</p>
      </div>
    </aside>
  );
}
