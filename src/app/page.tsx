"use client";

import { useState, useEffect } from "react";
import DigitalTwinChat from "@/components/DigitalTwinChat";
import { ABOUT_DATA } from "@/data/about";
import { EXPERIENCE_DATA } from "@/data/experience";
import { PROJECTS_DATA } from "@/data/projects";

type ModalType = 'none' | 'about' | 'experience' | 'projects';

export default function Home() {
  const [activeModal, setActiveModal] = useState<ModalType>('none');

  const closeModal = () => setActiveModal('none');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && activeModal !== 'none') {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModal]);

  return (
    <>
      <div className="bento-grid">
          
          {/* TOP ROW: HERO METRICS */}
          <div className="bento-item col-span-12 hover-lift" style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', padding: '40px 48px', alignItems: 'center', flexWrap: 'wrap', gap: '24px' }}>
            <div style={{ flex: '1 1 500px' }}>
              <h1 style={{ fontSize: 'clamp(2.5rem, 4vw, 3.5rem)', fontWeight: 800, marginBottom: '16px', lineHeight: 1.1 }}>
                Bridging <span className="text-gradient">Backend Scale</span><br/>& Generative AI.
              </h1>
              <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px' }}>
                AI Software Engineer specializing in event-driven microservices (Kafka/Spring Boot) and highly optimized RAG pipelines. I transform manual enterprise workflows into autonomous, intelligent systems.
              </p>
            </div>
            <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
              <div>
                <div className="metric-value">62%</div>
                <div className="metric-label">Less Manual Review</div>
              </div>
              <div>
                <div className="metric-value">10k+</div>
                <div className="metric-label">Events/Sec Sustained</div>
              </div>
              <div>
                <div className="metric-value">45%</div>
                <div className="metric-label">Efficiency Increase</div>
              </div>
            </div>
          </div>

          {/* LOWER ROWS */}
          
          {/* About / Essence (col-span-4) */}
          <div 
            className="bento-item col-span-4 hover-lift" 
            id="about" 
            role="button"
            tabIndex={0}
            onClick={() => setActiveModal('about')} 
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveModal('about'); } }}
            style={{ cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-primary)' }}>My Essence</h3>
              <span style={{ fontSize: '1.5rem', opacity: 0.5 }}>↗</span>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6, marginBottom: '24px' }}>
              I thrive at the intersection of heavy-duty backend engineering and artificial intelligence. My passion is architecting systems that are not just smart, but scalable and fault-tolerant.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {["Event-Driven Architecture", "RAG Pipelines", "AWS", "Spring Boot", "OpenAI"].map(tech => (
                <span key={tech} style={{ padding: '6px 12px', background: 'var(--surface-secondary)', borderRadius: '20px', fontSize: '0.85rem' }}>{tech}</span>
              ))}
            </div>
          </div>

          {/* Experience (col-span-8) */}
          <div 
            className="bento-item col-span-8 hover-lift" 
            id="experience" 
            role="button"
            tabIndex={0}
            onClick={() => setActiveModal('experience')} 
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveModal('experience'); } }}
            style={{ cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-primary)' }}>Industry Impact</h3>
              <span style={{ fontSize: '1.5rem', opacity: 0.5 }}>↗</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '1.1rem' }}>AI Software Engineer @ MetLife</strong>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>San Francisco Bay Area (Aug 2024 - Present)</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>Spearheading the integration of LLMs into enterprise workflows. I architected RAG pipelines using LangChain and pgvector, directly reducing manual claims review effort by 30% and increasing overall processing efficiency by 45%.</p>
              </div>
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', flexWrap: 'wrap' }}>
                  <strong style={{ fontSize: '1.1rem' }}>Software Developer @ TCS</strong>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>India (Jul 2021 - Jul 2024)</span>
                </div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.5 }}>Built the scalable backbone for enterprise banking. Designed Kafka-based event-processing workflows handling high-volume financial transactions, improving system responsiveness by 25% and reducing manual loan processing effort by 40%.</p>
              </div>
            </div>
          </div>

          {/* Selected Projects (col-span-7) */}
          <div 
            className="bento-item col-span-7 hover-lift" 
            id="portfolio" 
            role="button"
            tabIndex={0}
            onClick={() => setActiveModal('projects')} 
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setActiveModal('projects'); } }}
            style={{ cursor: 'pointer' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-primary)' }}>Selected Projects</h3>
              <span style={{ fontSize: '1.5rem', opacity: 0.5 }}>↗</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
              <div className="content-card" style={{ marginBottom: 0 }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '12px' }}>Claims Intelligence Platform</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>An LLM-integrated backend routing claims through a GPT-4o pipeline to auto-detect fraud.</p>
              </div>
              <div className="content-card" style={{ marginBottom: 0 }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '12px' }}>Distributed Banking Ledger</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>A CQRS + Event Sourcing ledger using Kafka for immutable transactions and zero data inconsistency.</p>
              </div>
              <div className="content-card" style={{ marginBottom: 0 }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '12px' }}>LLMoC: Cerebras WSE Model</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>An analytical pipeline simulating memory and compute throughput of the Cerebras Wafer-Scale Engine.</p>
              </div>
              <div className="content-card" style={{ marginBottom: 0 }}>
                <strong style={{ display: 'block', fontSize: '1.1rem', marginBottom: '12px' }}>EmoSync: Adaptive UI</strong>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>Real-time facial emotion recognition using OpenCV and Deep Learning to dynamically alter interface states.</p>
              </div>
            </div>
          </div>

          {/* Digital Twin Chat (col-span-5) */}
          <div className="bento-item col-span-5 hover-lift" id="chat" style={{ padding: 0, overflow: 'hidden', height: '650px' }}>
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <div style={{ padding: '32px 32px 16px 32px', flexShrink: 0 }}>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--accent-primary)' }}>Talk to my Digital Twin</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '8px' }}>Ask me about my technical choices and career impact.</p>
              </div>
              <div style={{ flex: 1, position: 'relative', minHeight: 0, overflow: 'hidden' }}>
                <DigitalTwinChat isWidget={true} />
              </div>
            </div>
          </div>
        </div>
      {/* --- MODALS --- */}
      {activeModal !== 'none' && (
        <div 
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
          onClick={closeModal}
        >
          <div 
            className="modal-content"
            onClick={e => e.stopPropagation()}
          >
            <button 
              onClick={closeModal} 
              className="modal-close-btn"
              aria-label="Close dialog"
            >&times;</button>

            {activeModal === 'about' && (
              <div>
                <h2 id="modal-title" className="page-title" style={{ fontSize: '2rem', marginBottom: '24px' }}>My Essence & Skills</h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '32px' }}>
                  <span dangerouslySetInnerHTML={{ __html: ABOUT_DATA.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '32px' }}>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '16px' }}>Technical Arsenal</h4>
                    <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '20px' }}>
                      {ABOUT_DATA.technicalArsenal.map((item, i) => (
                        <li key={i}><strong>{item.category}:</strong> {item.items}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.1rem', color: '#fff', marginBottom: '16px' }}>Education & Certs</h4>
                    <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '20px' }}>
                      {ABOUT_DATA.education.map((item, i) => (
                        <li key={i} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeModal === 'experience' && (
              <div>
                <h2 id="modal-title" className="page-title" style={{ fontSize: '2rem', marginBottom: '32px' }}>Industry Impact Details</h2>
                {EXPERIENCE_DATA.map((exp, idx) => (
                  <div key={idx} style={{ marginBottom: '40px' }}>
                    <h3 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '8px' }}>{exp.role} <span style={{ color: 'var(--text-secondary)', fontWeight: 400 }}>@ {exp.company}</span></h3>
                    <p style={{ color: 'var(--accent-primary)', fontSize: '0.9rem', marginBottom: '16px', letterSpacing: '0.05em', textTransform: 'uppercase' }}>{exp.duration}</p>
                    <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '20px' }}>
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} style={{ marginBottom: '12px' }} dangerouslySetInnerHTML={{ __html: bullet.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'projects' && (
              <div>
                <h2 id="modal-title" className="page-title" style={{ fontSize: '2rem', marginBottom: '32px' }}>Selected Projects Deep Dive</h2>
                {PROJECTS_DATA.map((proj, idx) => (
                  <div key={idx} className="content-card">
                    <h3 style={{ fontSize: '1.3rem', color: '#fff', marginBottom: '12px' }}>{proj.title}</h3>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '16px' }}><em>{proj.techStack}</em></p>
                    <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.7, paddingLeft: '20px', fontSize: '0.95rem' }}>
                      {proj.bullets.map((bullet, i) => (
                        <li key={i} style={{ marginBottom: '8px' }} dangerouslySetInnerHTML={{ __html: bullet }} />
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
