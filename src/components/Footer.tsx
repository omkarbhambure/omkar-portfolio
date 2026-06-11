export default function Footer() {
  return (
    <footer style={{ 
      padding: '60px 24px', 
      textAlign: 'center',
      borderTop: '1px solid var(--border-color)',
      marginTop: '100px'
    }}>
      <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '24px' }}>
        Get In Touch
      </h2>
      <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', margin: '0 auto 40px', fontSize: '1.1rem' }}>
        Currently looking for new opportunities. Whether you have a question, a project idea, or just want to say hi, my inbox is always open!
      </p>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '24px', flexWrap: 'wrap', marginBottom: '60px' }}>
        <a href="mailto:iamomkarb45@gmail.com" className="hover-lift" style={{
          padding: '12px 24px',
          background: 'var(--surface-secondary)',
          borderRadius: '8px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          📧 iamomkarb45@gmail.com
        </a>
        <a href="tel:4349531757" className="hover-lift" style={{
          padding: '12px 24px',
          background: 'var(--surface-secondary)',
          borderRadius: '8px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          📱 434-953-1757
        </a>
        <a href="https://www.linkedin.com/in/omkar-bh45" target="_blank" rel="noopener noreferrer" className="hover-lift" style={{
          padding: '12px 24px',
          background: 'var(--surface-secondary)',
          borderRadius: '8px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px'
        }}>
          💼 LinkedIn
        </a>
        <div className="hover-lift" style={{
          padding: '12px 24px',
          background: 'var(--surface-secondary)',
          borderRadius: '8px',
          border: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          color: 'var(--text-secondary)'
        }}>
          📍 Fremont, CA
        </div>
      </div>
      
      <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', fontFamily: 'monospace' }}>
        <p>Built with Next.js • Designed by Omkar B.</p>
        <p style={{ marginTop: '8px' }}>&copy; {new Date().getFullYear()} All rights reserved.</p>
      </div>
    </footer>
  );
}
