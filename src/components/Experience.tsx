export default function Experience() {
  const experiences = [
    {
      company: "MetLife",
      role: "AI Software Engineer",
      duration: "August 2025 - Present",
      description: [
        "Developed AI-powered backend services using Java, Spring Boot, and OpenAI APIs to automate insurance claims review and document-processing workflows.",
        "Built retrieval-augmented generation (RAG) pipelines using LangChain, pgvector, and OpenAI embeddings to improve contextual search relevance.",
        "Implemented chunking, metadata filtering, and semantic retrieval workflows improving document retrieval relevance by 25% and reducing irrelevant AI responses.",
        "Integrated AI inference APIs and prompt-engineering workflows to generate structured claim summaries, reducing manual review effort by 30%.",
        "Developed Kafka-based event-driven workflows for real-time transaction processing and asynchronous alert management across distributed microservices."
      ]
    },
    {
      company: "Tata Consultancy Services",
      role: "Software Developer",
      duration: "July 2021 - July 2024",
      description: [
        "Developed backend applications using Java, Spring Boot, Hibernate, and REST APIs for enterprise banking and loan-processing systems.",
        "Built scalable microservices and Kafka-based event-processing workflows supporting high-volume financial transaction operations.",
        "Implemented secure authentication and authorization mechanisms using Spring Security and JWT-based access control.",
        "Enhanced backend system performance using asynchronous processing, multithreading, and database query optimization techniques, reducing API response latency by 20%.",
        "Automated deployment workflows using Jenkins, Docker, Kubernetes, and AWS cloud services to improve release reliability and deployment efficiency."
      ]
    }
  ];

  return (
    <section id="experience" className="section container">
      <h2 style={{ 
        fontSize: 'clamp(2rem, 4vw, 3rem)', 
        fontWeight: 700, 
        marginBottom: '3rem',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        <span style={{ color: 'var(--accent-purple)' }}>02.</span> Experience
        <div style={{ flex: 1, height: '1px', background: 'var(--surface-secondary)', marginLeft: '16px' }} />
      </h2>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', position: 'relative' }}>
        {/* Timeline line */}
        <div style={{
          position: 'absolute',
          left: '24px',
          top: '0',
          bottom: '0',
          width: '2px',
          background: 'var(--surface-secondary)'
        }} />

        {experiences.map((exp, index) => (
          <div key={index} style={{ 
            position: 'relative',
            paddingLeft: '64px'
          }}>
            {/* Timeline dot */}
            <div style={{
              position: 'absolute',
              left: '19px',
              top: '6px',
              width: '12px',
              height: '12px',
              borderRadius: '50%',
              background: 'var(--accent-cyan)',
              boxShadow: 'var(--glow-shadow)'
            }} />

            <div className="glass-panel hover-lift" style={{ padding: '32px' }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                {exp.role} <span style={{ color: 'var(--accent-cyan)' }}>@ {exp.company}</span>
              </h3>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', marginTop: '0.5rem', fontFamily: 'monospace' }}>
                {exp.duration}
              </div>
              <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {exp.description.map((item, i) => (
                  <li key={i} style={{ lineHeight: 1.7 }}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
