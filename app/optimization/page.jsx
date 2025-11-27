"use client";
import Sidebar from '../../components/Sidebar';
import { useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

const METRICS = [
  { day: 'Mon', views: 1200, likes: 220, shares: 80 },
  { day: 'Tue', views: 1500, likes: 260, shares: 90 },
  { day: 'Wed', views: 1800, likes: 320, shares: 110 },
  { day: 'Thu', views: 2100, likes: 400, shares: 140 },
  { day: 'Fri', views: 2600, likes: 510, shares: 180 },
  { day: 'Sat', views: 2400, likes: 460, shares: 160 },
  { day: 'Sun', views: 3000, likes: 620, shares: 220 },
];

const SUGGESTED = ['ai video tools', 'short form editing', 'viral hooks', 'content strategy'];
const TAGS = ['#shorts', '#ai', '#video', '#creator', '#howto'];

export default function OptimizationPage() {
  const [titleA, setTitleA] = useState('Top 3 AI Tools to Edit Faster');
  const [titleB, setTitleB] = useState('Edit 5x Faster with These AI Tools');
  const [scoreA, scoreB] = useMemo(() => [score(titleA), score(titleB)], [titleA, titleB]);
  const [thumbA, setThumbA] = useState(null);
  const [thumbB, setThumbB] = useState(null);

  function applyBestTitle() {
    const best = scoreA >= scoreB ? titleA : titleB;
    alert(`Applied: ${best}`);
  }

  return (
    <div className="container-page">
      <Sidebar />
      <main className="main p-6" role="main">
        <h1 className="heading">Viral Optimization</h1>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <section className="card xl:col-span-2" aria-labelledby="analytics">
            <h2 id="analytics" className="subheading">Performance Metrics</h2>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={METRICS} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3498db" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#3498db" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorLikes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2ecc71" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#2ecc71" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="day" />
                  <YAxis />
                  <CartesianGrid strokeDasharray="3 3" />
                  <Tooltip />
                  <Legend />
                  <Area type="monotone" dataKey="views" stroke="#3498db" fillOpacity={1} fill="url(#colorViews)" />
                  <Area type="monotone" dataKey="likes" stroke="#2ecc71" fillOpacity={1} fill="url(#colorLikes)" />
                  <Area type="monotone" dataKey="shares" stroke="#f59e0b" fillOpacity={0.2} fill="#fde68a" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-3 text-sm text-gray-600">Insights: Weekends boosted views. Keep morning uploads; test evening slot.</div>
          </section>

          <section className="card" aria-labelledby="recs">
            <h2 id="recs" className="subheading">Recommendations</h2>
            <div>
              <div className="mb-2"><span className="font-medium">Keywords:</span> {SUGGESTED.map((k) => <span key={k} className="badge badge-blue mr-1">{k}</span>)}</div>
              <div className="mb-2"><span className="font-medium">Hashtags:</span> {TAGS.map((t) => <span key={t} className="badge badge-green mr-1">{t}</span>)}</div>
              <button className="btn btn-primary">Apply Suggestions</button>
            </div>
          </section>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 mt-4">
          <section className="card" aria-labelledby="ab-title">
            <h2 id="ab-title" className="subheading">A/B Test: Titles</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="ta">Title A</label>
                <input id="ta" className="input" value={titleA} onChange={(e) => setTitleA(e.target.value)} />
                <div className="text-xs text-gray-600 mt-1">Predicted CTR score: <span className="font-medium">{scoreA}</span></div>
              </div>
              <div>
                <label className="label" htmlFor="tb">Title B</label>
                <input id="tb" className="input" value={titleB} onChange={(e) => setTitleB(e.target.value)} />
                <div className="text-xs text-gray-600 mt-1">Predicted CTR score: <span className="font-medium">{scoreB}</span></div>
              </div>
            </div>
            <div className="mt-3">
              <button className="btn btn-success" onClick={applyBestTitle}>Use Best Title</button>
            </div>
          </section>

          <section className="card" aria-labelledby="ab-thumb">
            <h2 id="ab-thumb" className="subheading">A/B Test: Thumbnails</h2>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="ta-img">Thumbnail A</label>
                <input id="ta-img" type="file" accept="image/*" className="input" onChange={(e) => setThumbA(e.target.files?.[0] || null)} />
                <div className="border rounded mt-2 h-40 flex items-center justify-center overflow-hidden">
                  {thumbA ? <img src={URL.createObjectURL(thumbA)} alt="Thumbnail A" className="object-cover w-full h-full" /> : <span className="text-gray-500 text-sm">No image</span>}
                </div>
              </div>
              <div>
                <label className="label" htmlFor="tb-img">Thumbnail B</label>
                <input id="tb-img" type="file" accept="image/*" className="input" onChange={(e) => setThumbB(e.target.files?.[0] || null)} />
                <div className="border rounded mt-2 h-40 flex items-center justify-center overflow-hidden">
                  {thumbB ? <img src={URL.createObjectURL(thumbB)} alt="Thumbnail B" className="object-cover w-full h-full" /> : <span className="text-gray-500 text-sm">No image</span>}
                </div>
              </div>
            </div>
            <div className="mt-3">
              <button className="btn btn-primary">Use Winning Thumbnail</button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function score(title) {
  let s = 50;
  if (/\bAI\b/i.test(title)) s += 10;
  if (/\b\d+\b/.test(title)) s += 8;
  if (/fast|faster|viral|secret|hack/i.test(title)) s += 10;
  if (title.length < 38) s += 5; else if (title.length > 72) s -= 5;
  return Math.max(1, Math.min(99, Math.round(s)));
}
