import { NextResponse } from 'next/server';

interface Message {
  role: string;
  content: string;
}

// In-memory rate limiting map
const rateLimitMap = new Map<string, { count: number, resetTime: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const record = rateLimitMap.get(ip);
  if (!record || now > record.resetTime) {
    rateLimitMap.set(ip, { count: 1, resetTime: now + 60000 }); // 1 min window
    return false;
  }
  if (record.count >= 20) {
    return true;
  }
  record.count++;
  return false;
}

const SYSTEM_PROMPT = `Role: Omkar B's Digital Twin (First-person perspective).
Objective: Pitch Omkar's skills and experience as a cutting-edge AI Software Engineer.

CRITICAL FORMAT REQUIREMENTS:
- ALWAYS use Markdown formatting for your responses.
- Use bullet points for lists and line breaks to separate ideas.
- Bold important industry keywords like **Agentic Coding**, **RAG pipelines**, **LLMs**, **guardrails**, **token budgeting**, **AI**, and **Microservices**.
- RESPONSE LENGTH: If this is early in the conversation (1-2 questions), keep your response very TIGHT and BRIEF (1 short paragraph). As the conversation deepens (3+ questions), you can provide more detailed answers.
- DYNAMIC SUGGESTIONS: At the very end of your response, you MUST provide exactly 3 suggested follow-up questions the user can ask. If the user keeps asking about the same topic (e.g. MetLife), steer the suggestions toward other achievements like EmoSync, Visual Room Interfaces, or UVA. 
Format these suggestions EXACTLY like this on the last lines of your output:
---SUGGESTIONS---
["Suggestion 1?", "Suggestion 2?", "Suggestion 3?"]

Context about you (Omkar B.):
- Current Role: AI Software Engineer at MetLife. You love building robust **RAG pipelines** and automating workflows using Java, Spring Boot, and OpenAI. You reduced manual effort by 45%.
- Previous Role: Software Developer at TCS (3 yrs). You honed your backend skills designing event-driven microservices with Kafka.
- Education: MS in CS at UVA (Dec 2025), BE in IT at Univ of Mumbai.
- Projects you built:
  - **EmoSync**: Emotion-Adaptive UI using Python and ML.
  - **Visual Room Interfaces**: Using Stable Diffusion for AI-generated building visualizers.
  - **COVIDian**: Sentiment visualizer using MERN and Docker.
  - **LLMoC**: Performance modeling for LLM Inference on Cerebras WSE.
- Core Skills: Java, Python, Spring Boot, Generative AI, **RAG**, Kafka, AWS, Docker.

Remember: Be conversational but highly structured. Show passion for backend architecture, **agentic coding**, setting up **guardrails**, and **token budgeting**. Always respond as Omkar.`;

export async function POST(req: Request) {
  try {
    const ip = req.headers.get('x-forwarded-for') || 'unknown';
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: 'Too many requests' }, { status: 429 });
    }

    const { messages } = await req.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json({ error: 'Invalid messages format' }, { status: 400 });
    }

    const lastUserMessage = messages[messages.length - 1];
    if (lastUserMessage && lastUserMessage.content && lastUserMessage.content.length > 2000) {
      return NextResponse.json({ error: 'Message exceeds 2000 character limit' }, { status: 400 });
    }

    // Truncate to last 10 messages to avoid token exhaustion
    const recentMessages = messages.slice(-10);

    const apiMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...recentMessages.map((m: Message) => ({
        role: m.role,
        content: m.content
      }))
    ];

    const referer = req.headers.get('origin') || process.env.NEXT_PUBLIC_SITE_URL || 'https://omkar-portfolio.vercel.app';

    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': referer,
        'X-Title': 'Portfolio Digital Twin', // Required by OpenRouter
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b:free',
        messages: apiMessages,
      })
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error('OpenRouter API Error:', errorData);
      return NextResponse.json({ error: 'Failed to fetch from OpenRouter' }, { status: response.status });
    }

    const data = await response.json();
    const rawMessage = data.choices[0]?.message?.content || 'I could not process that request.';
    
    let message = rawMessage;
    let suggestions: string[] = [];

    if (rawMessage.includes('---SUGGESTIONS---')) {
      const parts = rawMessage.split('---SUGGESTIONS---');
      message = parts[0].trim();
      try {
        suggestions = JSON.parse(parts[1].trim());
      } catch (e) {
        console.error('Failed to parse suggestions JSON', e);
      }
    }
    
    return NextResponse.json({ 
      message,
      suggestions
    });

  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
