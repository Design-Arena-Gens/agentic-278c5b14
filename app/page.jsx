import Sidebar from '../components/Sidebar';
import Link from 'next/link';

export default function Page() {
  return (
    <div className="container-page">
      <Sidebar />
      <main className="main p-6" role="main">
        <h1 className="heading">Video Automation Dashboard</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          <Card title="Trend Identification" href="/trends" desc="Discover trending topics across platforms with sortable, filterable insights." />
          <Card title="Content Creation" href="/content" desc="Generate scripts with GPT, preview visuals, tailor tone and audience." />
          <Card title="Video Clipping" href="/clipping" desc="Search popular videos, trim precisely with waveform, add captions/effects." />
          <Card title="Scheduling & Uploading" href="/scheduling" desc="Organize in Sheets, plan a twice-daily schedule for Shorts uploads." />
          <Card title="Viral Optimization" href="/optimization" desc="Get keyword/hashtag advice, A/B test titles/thumbnails, see performance charts." />
        </div>
      </main>
    </div>
  );
}

function Card({ title, desc, href }) {
  return (
    <div className="card" role="region" aria-labelledby={title.replace(/\s+/g, '-')}> 
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 id={title.replace(/\s+/g, '-')} className="subheading">{title}</h2>
          <p className="text-sm text-gray-600">{desc}</p>
        </div>
        <Link className="btn btn-primary" href={href} aria-label={`Open ${title}`}>
          Open
        </Link>
      </div>
    </div>
  );
}
