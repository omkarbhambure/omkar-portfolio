import { PROJECTS_DATA } from "@/data/projects";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Omkar B.",
  description: "Selected Projects by Omkar B., AI Software Engineer",
};

export default function ProjectsPage() {
  return (
    <div className="page-container">
      <h2 className="page-title" style={{ marginBottom: '40px' }}>Selected Projects</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '32px' }}>
        {PROJECTS_DATA.map((proj, idx) => (
          <div key={idx} className="content-card" style={{ marginBottom: 0, display: 'flex', flexDirection: 'column' }}>
            <h3 style={{ fontSize: '1.5rem', color: '#fff', marginBottom: '12px' }}>{proj.title}</h3>
            <div style={{ fontSize: '0.9rem', color: 'var(--accent-primary)', marginBottom: '20px', fontWeight: 600, letterSpacing: '0.05em' }}>
              {proj.techStack}
            </div>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.7, paddingLeft: '20px', fontSize: '1rem', flex: 1 }}>
              {proj.bullets.map((bullet, i) => (
                <li key={i} dangerouslySetInnerHTML={{ __html: bullet }} />
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
