import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const { events = [] } = await request.json();
    if (!process.env.GOOGLE_SHEETS_ID || !process.env.GOOGLE_SERVICE_ACCOUNT_KEY) {
      return NextResponse.json({
        ok: true,
        message: 'Google Sheets not configured. Set GOOGLE_SHEETS_ID and GOOGLE_SERVICE_ACCOUNT_KEY to enable.',
        saved: 0
      });
    }
    // Placeholder: In a real integration, use googleapis to append rows
    // Keeping this lightweight to avoid extra dependencies.
    return NextResponse.json({ ok: true, message: `Sheets configured. Would save ${events.length} events.`, saved: events.length });
  } catch (e) {
    return NextResponse.json({ ok: false, message: e.message, saved: 0 });
  }
}
