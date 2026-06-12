import { EXPERIENCE_DATA } from "@/data/experience";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experience | Omkar B.",
  description: "Work Experience of Omkar B., AI Software Engineer",
};

export default function ExperiencePage() {
  return (
    <div className="page-container">
      <h2 className="page-title" style={{ marginBottom: '40px' }}>Experience</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
        {EXPERIENCE_DATA.map((exp, idx) => (
          <div key={idx} className="content-card" style={{ marginBottom: 0 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '16px', flexWrap: 'wrap', gap: '10px' }}>
              <h3 style={{ fontSize: '1.6rem', color: '#fff', margin: 0 }}>{exp.role} <span style={{ color: 'var(--accent-primary)' }}>@ {exp.company}</span></h3>
              <span style={{ color: 'var(--text-secondary)', fontSize: '1rem' }}>{exp.duration} | {exp.location}</span>
            </div>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.8, paddingLeft: '20px', fontSize: '1.1rem' }}>
              {exp.bullets.map((bullet, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: bullet.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
