"use client";
import Sidebar from '../../components/Sidebar';
import { useEffect, useMemo, useState } from 'react';

const REGIONS = [
  { value: 'US', label: 'United States' },
  { value: 'EU', label: 'European Union' },
  { value: 'GLOBAL', label: 'Global' },
];

const SOURCES = ['Google Trends', 'TikTok', 'YouTube'];

export default function TrendsPage() {
  const [region, setRegion] = useState('US');
  const [query, setQuery] = useState('');
  const [data, setData] = useState([]);
  const [sortKey, setSortKey] = useState('searchVolume');
  const [sortDir, setSortDir] = useState('desc');

  useEffect(() => {
    async function load() {
      const res = await fetch(`/api/trends?region=${region}`);
      const json = await res.json();
      setData(json.trends || []);
    }
    load();
  }, [region]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const items = q ? data.filter((d) => d.title.toLowerCase().includes(q)) : data;
    const sorted = items.slice().sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      if (av === bv) return 0;
      if (sortDir === 'asc') return av > bv ? 1 : -1;
      return av < bv ? 1 : -1;
    });
    return sorted;
  }, [data, query, sortKey, sortDir]);

  function toggleSort(key) {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('desc');
    }
  }

  function handleAnalyze(trend) {
    try {
      localStorage.setItem('selectedTrend', trend.title);
      window.location.href = '/content';
    } catch {}
  }

  return (
    <div className="container-page">
      <Sidebar />
      <main className="main p-6" role="main">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h1 className="heading">Trend Identification</h1>
          <div className="flex gap-2">
            <label className="sr-only" htmlFor="region">Region</label>
            <select id="region" className="input w-44" value={region} onChange={(e) => setRegion(e.target.value)} aria-label="Region filter">
              {REGIONS.map((r) => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
            <label className="sr-only" htmlFor="query">Search</label>
            <input id="query" className="input" placeholder="Filter topics..." value={query} onChange={(e) => setQuery(e.target.value)} aria-label="Filter topics" />
          </div>
        </div>

        <div className="card overflow-x-auto" role="region" aria-labelledby="trends-table">
          <h2 id="trends-table" className="subheading mb-3">Trending Topics</h2>
          <table className="table" aria-describedby="trends-help">
            <caption id="trends-help" className="text-left text-xs text-gray-500 mb-2">Sortable columns; use Analyze to continue.</caption>
            <thead>
              <tr className="border-b">
                <th className="th py-2 cursor-pointer" onClick={() => toggleSort('title')}>Title</th>
                <th className="th py-2 cursor-pointer" onClick={() => toggleSort('searchVolume')}>Search Volume</th>
                <th className="th py-2">Source</th>
                <th className="th py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((row) => (
                <tr key={row.id} className="border-b hover:bg-gray-50">
                  <td className="td font-medium pr-4">{row.title}</td>
                  <td className="td pr-4">
                    <div className="flex items-center gap-2" aria-label={`Search volume ${row.searchVolume}`}>
                      <div className="h-2 w-40 bg-gray-200 rounded">
                        <div className="h-2 bg-primary rounded" style={{ width: `${Math.min(100, Math.round(row.searchVolume / 10))}%` }} />
                      </div>
                      <span className="text-xs text-gray-600">{row.searchVolume.toLocaleString()}</span>
                    </div>
                  </td>
                  <td className="td pr-4">
                    <span className={`badge ${row.source === 'TikTok' ? 'badge-green' : row.source === 'YouTube' ? 'badge-red' : 'badge-blue'}`}>{row.source}</span>
                  </td>
                  <td className="td">
                    <button className="btn btn-primary" onClick={() => handleAnalyze(row)} aria-label={`Analyze ${row.title}`}>Analyze</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
