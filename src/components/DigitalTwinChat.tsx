"use client";

import { useState, useRef, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';

type Message = {
  role: 'user' | 'assistant';
  content: string;
};

export default function DigitalTwinChat({ isWidget = false }: { isWidget?: boolean }) {
  const [messages, setMessages] = useState<Message[]>([
    { role: 'assistant', content: "Hi! I'm Omkar's Digital Twin. Ask me anything about my career or projects!" }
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

  const unaskedSuggestions = dynamicSuggestions.filter(
    (s) => !messages.some((m) => m.content === s)
  );

  const content = (
    <div style={{
      width: '100%',
      height: isWidget ? '100%' : '600px',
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
        padding: isWidget ? '16px' : '24px',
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
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: msg.role === 'user' ? 'var(--surface-secondary)' : 'var(--accent-gradient)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexShrink: 0,
              color: '#fff',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              boxShadow: msg.role === 'assistant' ? 'var(--glow-shadow)' : 'none'
            }}>
              {msg.role === 'user' ? 'U' : 'OB'}
            </div>
            <div 
              className="markdown-content"
              style={{
                maxWidth: '85%',
                padding: '12px 16px',
                borderRadius: '12px',
                background: msg.role === 'user' ? 'var(--surface-secondary)' : 'var(--surface-primary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                fontSize: '0.95rem',
                lineHeight: 1.5,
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
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              background: 'var(--accent-gradient)',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              flexShrink: 0,
              color: '#fff',
              fontSize: '0.8rem',
              fontWeight: 'bold',
              boxShadow: 'var(--glow-shadow)'
            }}>
              OB
            </div>
            <div style={{
              padding: '12px 16px',
              borderRadius: '12px',
              background: 'var(--surface-primary)',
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
        padding: isWidget ? '16px' : '24px',
        borderTop: '1px solid var(--border-color)',
        background: 'transparent'
      }}>
        {unaskedSuggestions.length > 0 && (
          <div className="hide-scrollbar" style={{ 
            display: 'flex', 
            gap: '8px', 
            marginBottom: '12px',
            overflowX: 'auto',
            paddingBottom: '8px',
          }}>
            {unaskedSuggestions.map((suggestion, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(suggestion)}
                disabled={isLoading}
                className="hover-lift"
                style={{
                  padding: '6px 12px',
                  borderRadius: '16px',
                  border: '1px solid var(--accent-primary)',
                  background: 'transparent',
                  color: 'var(--text-primary)',
                  fontSize: '0.85rem',
                  cursor: isLoading ? 'not-allowed' : 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                {suggestion}
              </button>
            ))}
          </div>
        )}
        <div style={{ display: 'flex', gap: '8px' }}>
          <label htmlFor="chat-input" className="sr-only">Message Digital Twin</label>
          <input 
            id="chat-input"
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
            placeholder="Message Digital Twin..."
            style={{
              flex: 1,
              padding: '12px 16px',
              borderRadius: '10px',
              border: '1px solid var(--border-color)',
              background: 'var(--surface-secondary)',
              color: 'var(--text-primary)',
              outline: 'none',
              fontSize: '0.95rem'
            }}
          />
          <button 
            onClick={() => handleSend(input)}
            disabled={isLoading || !input.trim()}
            className="hover-lift"
            style={{
              padding: '0 20px',
              borderRadius: '10px',
              border: 'none',
              background: 'var(--accent-primary)',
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
  );

  return content;
}
