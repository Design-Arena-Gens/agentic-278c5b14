import { NextResponse } from 'next/server';

const SAMPLE = {
  US: [
    { id: 'us-1', title: 'Black Friday Deals', searchVolume: 120000, source: 'Google Trends' },
    { id: 'us-2', title: 'AI Video Tools', searchVolume: 85000, source: 'YouTube' },
    { id: 'us-3', title: 'TikTok Challenges', searchVolume: 92000, source: 'TikTok' },
    { id: 'us-4', title: 'Holiday Recipes', searchVolume: 78000, source: 'Google Trends' }
  ],
  EU: [
    { id: 'eu-1', title: 'EU AI Act', searchVolume: 68000, source: 'Google Trends' },
    { id: 'eu-2', title: 'Euro Cup Highlights', searchVolume: 74000, source: 'YouTube' },
    { id: 'eu-3', title: 'Sustainable Fashion', searchVolume: 52000, source: 'TikTok' },
  ],
  GLOBAL: [
    { id: 'g-1', title: 'Open Source LLMs', searchVolume: 110000, source: 'YouTube' },
    { id: 'g-2', title: 'SpaceX Launch', searchVolume: 90000, source: 'Google Trends' },
    { id: 'g-3', title: 'Motivational Podcasts', searchVolume: 65000, source: 'TikTok' },
  ],
};

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const region = searchParams.get('region') || 'US';
  const trends = SAMPLE[region] || SAMPLE.US;
  return NextResponse.json({ trends });
}
