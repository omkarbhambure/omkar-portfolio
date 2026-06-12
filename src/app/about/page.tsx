import { ABOUT_DATA } from "@/data/about";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Omkar B.",
  description: "About Omkar B., AI Software Engineer",
};

export default function AboutPage() {
  return (
    <div className="page-container">
      <h2 className="page-title" style={{ marginBottom: '24px' }}>My Essence & Skills</h2>
      <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '40px' }}>
        <span dangerouslySetInnerHTML={{ __html: ABOUT_DATA.description.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '40px' }}>
        <div className="content-card">
          <h4 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '20px' }}>Technical Arsenal</h4>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: 2, paddingLeft: '20px', fontSize: '1.1rem' }}>
            {ABOUT_DATA.technicalArsenal.map((item, i) => (
              <li key={i}><strong>{item.category}:</strong> {item.items}</li>
            ))}
          </ul>
        </div>
        <div className="content-card">
          <h4 style={{ fontSize: '1.4rem', color: '#fff', marginBottom: '20px' }}>Education & Certs</h4>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: 2, paddingLeft: '20px', fontSize: '1.1rem' }}>
            {ABOUT_DATA.education.map((item, i) => (
              <li key={i} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>') }} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
