export default function About() {
  const skills = [
    "Java", "Python", "Spring Boot", "Generative AI", "RAG", "LLMs", 
    "LangChain", "OpenAI", "AWS", "Microservices", "Apache Kafka", 
    "PostgreSQL", "Docker", "Kubernetes"
  ];

  const certifications = [
    "Convolutional Neural Networks",
    "Divide and Conquer, Sorting, Randomized Algorithms",
    "TensorFlow for AI, Machine Learning, Deep Learning",
    "Improving Deep Neural Networks",
    "Natural Language Processing in TensorFlow"
  ];

  return (
    <section id="about" className="section container">
      <h2 style={{ 
        fontSize: 'clamp(2rem, 4vw, 3rem)', 
        fontWeight: 700, 
        marginBottom: '3rem',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        <span style={{ color: 'var(--accent-purple)' }}>01.</span> About Me
        <div style={{ flex: 1, height: '1px', background: 'var(--surface-secondary)', marginLeft: '16px' }} />
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '48px' }}>
        <div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
            I am an AI Software Engineer with 3+ years of experience building scalable backend systems and production-grade AI applications. 
            I specialize in Retrieval-Augmented Generation (RAG), semantic search, and cloud-native microservices.
          </p>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', marginBottom: '2rem' }}>
            My focus is on designing high-performance APIs, AI-powered automation workflows, and event-driven architectures that drive operational efficiency.
          </p>
          
          <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--text-primary)' }}>Core Technologies</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {skills.map(skill => (
              <span key={skill} style={{
                background: 'var(--surface-secondary)',
                color: 'var(--accent-cyan)',
                padding: '6px 12px',
                borderRadius: '4px',
                fontSize: '0.9rem',
                border: '1px solid var(--border-color)'
              }}>
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
          <div className="glass-panel" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--accent-purple)' }}>Education</h3>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Master of Science - Computer Science</div>
              <div style={{ color: 'var(--text-secondary)' }}>University of Virginia • 2024 - 2025</div>
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: '1.1rem' }}>Bachelor of Engineering - Information Technology</div>
              <div style={{ color: 'var(--text-secondary)' }}>University of Mumbai • 2017 - 2021</div>
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '32px' }}>
            <h3 style={{ fontSize: '1.3rem', fontWeight: 600, marginBottom: '1.5rem', color: 'var(--accent-purple)' }}>Certifications</h3>
            <ul style={{ color: 'var(--text-secondary)', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {certifications.map(cert => (
                <li key={cert}>{cert}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
