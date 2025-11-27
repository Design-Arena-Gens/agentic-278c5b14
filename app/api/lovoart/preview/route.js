import { NextResponse } from 'next/server';

// Placeholder route to simulate LovoArt preview generation
export async function POST(request) {
  try {
    const { script = '', visualStyle = 'Modern Clean' } = await request.json();
    if (!script.trim()) return NextResponse.json({ previewUrl: '' });

    // Return a royalty-free sample video as a stand-in preview
    const sample = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
    return NextResponse.json({ previewUrl: sample, note: `Style: ${visualStyle}` });
  } catch (e) {
    return NextResponse.json({ previewUrl: '' });
  }
}
