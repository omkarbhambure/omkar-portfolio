"use client";

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function DigitalTwinChat() {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm Omkar's Digital Twin. I'm a passionate AI Software Engineer. Ask me anything about my career, my projects, or my experience!" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [dynamicSuggestions, setDynamicSuggestions] = useState<string[]>([
    "Tell me about your RAG experience.",
    "What did you build at MetLife?",
    "Explain the EmoSync project."
  ]);
  
  const chatContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    if (chatContainerRef.current) {
      chatContainerRef.current.scrollTop = chatContainerRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSend = async (text: string) => {
    if (!text.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', content: text };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map(m => ({ role: m.role, content: m.content }))
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Failed to fetch response');
      }

      setMessages(prev => [...prev, { role: 'assistant', content: data.message }]);
      
      if (data.suggestions && Array.isArray(data.suggestions) && data.suggestions.length > 0) {
        setDynamicSuggestions(data.suggestions);
      }
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, I encountered an error connecting to my server. Please try again later.' }]);
    } finally {
      setIsLoading(false);
    }
  };

  // Only show suggestions that the user hasn't asked yet
  const unaskedSuggestions = dynamicSuggestions.filter(
    (s) => !messages.some((m) => m.content === s)
  );

  return (
    <section id="chat" className="section container">
      <h2 style={{ 
        fontSize: 'clamp(2rem, 4vw, 3rem)', 
        fontWeight: 700, 
        marginBottom: '3rem',
        display: 'flex',
        alignItems: 'center',
        gap: '16px'
      }}>
        <span style={{ color: 'var(--accent-purple)' }}>04.</span> Talk to my Digital Twin
        <div style={{ flex: 1, height: '1px', background: 'var(--surface-secondary)', marginLeft: '16px' }} />
      </h2>

      <div className="glass-panel" style={{
        maxWidth: '800px',
        margin: '0 auto',
        height: '600px',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden'
      }}>
        {/* Messages Area */}
        <div 
          ref={chatContainerRef}
          style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
          scrollBehavior: 'smooth'
        }}>
          {messages.map((msg, idx) => (
            <div key={idx} style={{
              display: 'flex',
              gap: '16px',
              alignItems: 'flex-start',
              flexDirection: msg.role === 'user' ? 'row-reverse' : 'row'
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: msg.role === 'user' ? 'var(--surface-secondary)' : 'var(--accent-gradient)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
                color: '#fff',
                fontWeight: 'bold',
                boxShadow: msg.role === 'assistant' ? 'var(--glow-shadow)' : 'none'
              }}>
                {msg.role === 'user' ? 'U' : 'OB'}
              </div>
              <div 
                className="markdown-content"
                style={{
                  maxWidth: '80%',
                  padding: '16px 20px',
                  borderRadius: '12px',
                  background: msg.role === 'user' ? 'var(--surface-secondary)' : 'rgba(6, 182, 212, 0.05)',
                  color: 'var(--text-primary)',
                  border: '1px solid var(--border-color)',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                }}>
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            </div>
          ))}
          {isLoading && (
            <div style={{
              display: 'flex',
              gap: '16px',
              alignItems: 'flex-start',
            }}>
              <div style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'var(--accent-gradient)',
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                flexShrink: 0,
                color: '#fff',
                fontWeight: 'bold',
                boxShadow: 'var(--glow-shadow)'
              }}>
                OB
              </div>
              <div style={{
                padding: '16px 20px',
                borderRadius: '12px',
                background: 'rgba(6, 182, 212, 0.05)',
                border: '1px solid var(--border-color)',
                color: 'var(--text-secondary)'
              }}>
                Typing...
              </div>
            </div>
          )}
        </div>

        {/* Input Area & Suggestions */}
        <div style={{
          padding: '24px',
          borderTop: '1px solid var(--border-color)',
          background: 'var(--bg-primary)'
        }}>
          {unaskedSuggestions.length > 0 && (
            <div style={{ 
              display: 'flex', 
              gap: '12px', 
              marginBottom: '16px',
              overflowX: 'auto',
              paddingBottom: '8px',
              scrollbarWidth: 'none', // Firefox
              msOverflowStyle: 'none', // IE/Edge
            }}>
              <style dangerouslySetInnerHTML={{__html: `
                div::-webkit-scrollbar { display: none; }
              `}} />
              {unaskedSuggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(suggestion)}
                  disabled={isLoading}
                  className="hover-lift"
                  style={{
                    padding: '8px 16px',
                    borderRadius: '20px',
                    border: '1px solid var(--accent-purple)',
                    background: 'transparent',
                    color: 'var(--text-primary)',
                    fontSize: '0.9rem',
                    cursor: isLoading ? 'not-allowed' : 'pointer',
                    whiteSpace: 'nowrap'
                  }}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          )}
          <div style={{ display: 'flex', gap: '12px' }}>
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
              placeholder="Message Omkar's Digital Twin..."
              style={{
                flex: 1,
                padding: '16px 20px',
                borderRadius: '12px',
                border: '1px solid var(--border-color)',
                background: 'var(--surface-secondary)',
                color: 'var(--text-primary)',
                outline: 'none',
                fontSize: '1rem'
              }}
            />
            <button 
              onClick={() => handleSend(input)}
              disabled={isLoading || !input.trim()}
              className="hover-lift"
              style={{
                padding: '0 24px',
                borderRadius: '12px',
                border: 'none',
                background: 'var(--accent-purple)',
                color: '#fff',
                cursor: (isLoading || !input.trim()) ? 'not-allowed' : 'pointer',
                opacity: (isLoading || !input.trim()) ? 0.6 : 1,
                fontWeight: 600
              }}
            >
              Send
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
