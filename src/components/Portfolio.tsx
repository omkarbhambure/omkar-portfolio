import Link from 'next/link';

export default function Portfolio() {
  const projects = [
    {
      title: "Enterprise RAG Pipeline",
      description: "A highly scalable Retrieval-Augmented Generation system for internal document search.",
      tech: ["Python", "LangChain", "pgvector", "OpenAI"],
      link: "#"
    },
    {
      title: "Real-time Transaction Engine",
      description: "Kafka-based event-driven workflow for processing high-volume financial transactions.",
      tech: ["Java", "Spring Boot", "Kafka", "PostgreSQL"],
      link: "#"
    },
    {
      title: "AI Claims Automation",
      description: "Intelligent document processing system to extract structured data from insurance claims.",
      tech: ["Java", "Spring Boot", "LLMs", "AWS"],
      link: "#"
    }
  ];

  return (
    <section id="portfolio" className="section container">
      <h2 style={{ 
        fontSize: 'clamp(2rem, 4vw, 3rem)', 
        fontWeight: 700, 
        marginBottom: '3rem',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        <span style={{ color: 'var(--accent-purple)' }}>03.</span> Portfolio
        <div style={{ flex: 1, height: '1px', background: 'var(--surface-secondary)', marginLeft: '16px' }} />
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
        {projects.map((project, i) => (
          <Link key={i} href={project.link} className="glass-panel hover-lift" style={{ 
            padding: '32px', 
            display: 'flex', 
            flexDirection: 'column',
            height: '100%',
            cursor: 'pointer'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <div style={{ width: '40px', height: '40px', color: 'var(--accent-cyan)' }}>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 0 1 4.5 9.75h15A2.25 2.25 0 0 1 21.75 12v.75m-8.69-6.44-2.12-2.12a1.5 1.5 0 0 0-1.061-.44H4.5A2.25 2.25 0 0 0 2.25 6v12a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18V9a2.25 2.25 0 0 0-2.25-2.25h-5.379a1.5 1.5 0 0 1-1.06-.44Z" />
                </svg>
              </div>
            </div>
            
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '16px' }}>
              {project.title}
            </h3>
            
            <p style={{ color: 'var(--text-secondary)', marginBottom: '24px', flex: 1, lineHeight: 1.6 }}>
              {project.description}
            </p>
            
            <ul style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', listStyle: 'none', color: 'var(--text-secondary)', fontFamily: 'monospace', fontSize: '0.85rem' }}>
              {project.tech.map(tech => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </Link>
        ))}
      </div>
    </section>
  );
}
