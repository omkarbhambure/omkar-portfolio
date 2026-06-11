import Link from 'next/link';

export default function Header() {
  return (
    <header className="glass-panel" style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',
      width: '90%',
      maxWidth: '1200px',
      zIndex: 1000,
      padding: '16px 32px',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
    }}>
      <div style={{ fontWeight: 700, fontSize: '1.2rem', letterSpacing: '-0.02em' }}>
        <Link href="#hero" className="text-gradient">Omkar B.</Link>
      </div>
      <nav style={{ display: 'flex', gap: '24px', fontWeight: 500, fontSize: '0.95rem' }}>
        <Link href="#about">About</Link>
        <Link href="#experience">Experience</Link>
        <Link href="#portfolio">Portfolio</Link>
        <Link href="#chat" style={{ color: 'var(--accent-cyan)' }}>Digital Twin</Link>
      </nav>
    </header>
  );
}
