import DigitalTwinChat from "@/components/DigitalTwinChat";
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Digital Twin | Omkar B.",
  description: "Chat with Omkar's AI Digital Twin.",
};

export default function ChatPage() {
  return (
    <div className="page-container">
      <h2 className="page-title" style={{ marginBottom: '24px' }}>Digital Twin</h2>
      <p style={{ color: 'var(--text-secondary)', marginBottom: '40px', fontSize: '1.1rem' }}>
        Have a conversation with an AI model trained on my resume and projects.
      </p>
      <div className="content-card" style={{ padding: 0, overflow: 'hidden' }}>
        <DigitalTwinChat isWidget={true} />
      </div>
    </div>
  );
}
