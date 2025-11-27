import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { trend = 'Topic', tone = 'Informative', length = 60, audience = 'General' } = await request.json();

    // If OPENAI_API_KEY is present, attempt a real call (kept simple, no external dep)
    const hasKey = !!process.env.OPENAI_API_KEY;

    if (!hasKey) {
      const mock = `# Script: ${trend}\n\nIntro: In this ${tone.toLowerCase()} ${length}-second breakdown, we'll explore ${trend} for ${audience}.\n\nHook: Here's what most people miss about ${trend}...\n\nBody: 1) Context\n2) Key insight\n3) Actionable tip\n\nCTA: Follow for daily ${trend} bites!`;
      return NextResponse.json({ script: mock, source: 'mock' });
    }

    // Minimal real-call example via fetch to OpenAI REST (no SDK)
    const apiRes = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`
      },
      body: JSON.stringify({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are a concise short-form video scriptwriter.' },
          { role: 'user', content: `Trend: ${trend}\nTone: ${tone}\nLength: ${length}s\nAudience: ${audience}\nWrite a short-form script with clear sections: Hook, Body (3 bullets), CTA.` }
        ],
        temperature: 0.7
      })
    });

    if (!apiRes.ok) {
      throw new Error(`OpenAI error ${apiRes.status}`);
    }
    const data = await apiRes.json();
    const content = data.choices?.[0]?.message?.content || '';
    return NextResponse.json({ script: content, source: 'openai' });
  } catch (e) {
    return NextResponse.json({ error: e.message, script: '', source: 'error' }, { status: 200 });
  }
}
