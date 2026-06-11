import Link from 'next/link';

export default function Hero() {
  return (
    <section id="hero" className="section container" style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      paddingTop: '100px'
    }}>
      <div style={{ maxWidth: '800px' }}>
        <h2 className="animate-fade-in-up delay-1" style={{ 
          color: 'var(--accent-cyan)', 
          fontWeight: 600, 
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
          marginBottom: '1rem',
          fontSize: '0.9rem'
        }}>
          Hello, I am
        </h2>
        
        <h1 className="animate-fade-in-up delay-2" style={{ 
          fontSize: 'clamp(3rem, 8vw, 5rem)', 
          fontWeight: 800, 
          lineHeight: 1.1,
          marginBottom: '1rem',
          letterSpacing: '-0.03em'
        }}>
          Omkar B.
        </h1>
        
        <h2 className="animate-fade-in-up delay-2 text-gradient" style={{ 
          fontSize: 'clamp(2rem, 5vw, 3.5rem)', 
          fontWeight: 700, 
          lineHeight: 1.2,
          marginBottom: '2rem'
        }}>
          AI Software Engineer.
        </h2>
        
        <p className="animate-fade-in-up delay-3" style={{
          color: 'var(--text-secondary)',
          fontSize: '1.2rem',
          maxWidth: '600px',
          marginBottom: '3rem',
          lineHeight: 1.8
        }}>
          Specializing in Generative AI, Retrieval-Augmented Generation (RAG), LLM integrations, and building scalable, cloud-native microservices for the enterprise.
        </p>
        
        <div className="animate-fade-in-up delay-3" style={{ display: 'flex', gap: '16px' }}>
          <Link href="#portfolio" style={{
            background: 'var(--accent-gradient)',
            color: '#fff',
            padding: '16px 32px',
            borderRadius: '8px',
            fontWeight: 600,
            boxShadow: 'var(--glow-shadow)'
          }}>
            View My Work
          </Link>
          <a href="mailto:iamomkarb45@gmail.com" className="glass-panel" style={{
            padding: '16px 32px',
            color: 'var(--text-primary)',
            fontWeight: 600,
            border: '1px solid var(--accent-purple)'
          }}>
            Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
