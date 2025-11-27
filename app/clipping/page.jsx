"use client";
import Sidebar from '../../components/Sidebar';
import { useEffect, useRef, useState } from 'react';
import WaveSurfer from 'wavesurfer.js';

const SAMPLE_RESULTS = [
  { id: 'v1', title: 'MrBeast Extreme Challenge', url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', source: 'YouTube' },
  { id: 'v2', title: 'Top Podcast Moments', url: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4', source: 'Podcast' },
];

export default function ClippingPage() {
  const [query, setQuery] = useState('AI tools');
  const [results, setResults] = useState(SAMPLE_RESULTS);
  const [selected, setSelected] = useState(SAMPLE_RESULTS[0]);
  const [start, setStart] = useState(0);
  const [end, setEnd] = useState(10);
  const [captions, setCaptions] = useState(true);
  const [effect, setEffect] = useState('none');

  const videoRef = useRef(null);
  const waveRef = useRef(null);
  const wave = useRef(null);

  useEffect(() => {
    if (!waveRef.current || !selected) return;
    wave.current?.destroy?.();
    wave.current = WaveSurfer.create({
      container: waveRef.current,
      waveColor: '#93c5fd',
      progressColor: '#3498db',
      cursorColor: '#3498db',
      height: 64,
      responsive: true,
    });
    wave.current.load(selected.url);
    return () => wave.current?.destroy?.();
  }, [selected]);

  function onSearch(e) {
    e.preventDefault();
    setResults(SAMPLE_RESULTS);
  }

  function onTimeChange(which, value) {
    const v = Math.max(0, Number(value));
    if (which === 'start') setStart(Math.min(v, end - 1));
    else setEnd(Math.max(v, start + 1));
  }

  const filterClass = effect === 'grayscale' ? 'grayscale' : effect === 'contrast' ? 'contrast-125' : '';

  return (
    <div className="container-page">
      <Sidebar />
      <main className="main p-6" role="main">
        <h1 className="heading">Video Clipping</h1>
        <form onSubmit={onSearch} className="card mb-4 flex flex-col gap-3" aria-label="Search clips">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="label" htmlFor="q">Search related videos</label>
              <input id="q" className="input" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="MrBeast, podcasts, etc." />
            </div>
            <div className="flex items-end gap-2">
              <button className="btn btn-primary" type="submit">Search</button>
            </div>
          </div>
          <div className="flex gap-2 overflow-auto" role="listbox" aria-label="Results">
            {results.map((r) => (
              <button key={r.id} type="button" onClick={() => setSelected(r)} className={`border rounded-md px-3 py-2 text-left min-w-[220px] ${selected?.id === r.id ? 'border-primary' : 'border-gray-200'}`} aria-selected={selected?.id === r.id}>
                <div className="font-medium">{r.title}</div>
                <div className="text-xs text-gray-500">{r.source}</div>
              </button>
            ))}
          </div>
        </form>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <section className="card" aria-labelledby="player">
            <h2 id="player" className="subheading">Player & Trim</h2>
            <div className="space-y-3">
              <video ref={videoRef} src={selected?.url} controls className={`w-full rounded-md border ${filterClass}`} />
              <div ref={waveRef} aria-label="Waveform" />
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label" htmlFor="start">Start (s)</label>
                  <input id="start" type="number" className="input" value={start} onChange={(e) => onTimeChange('start', e.target.value)} />
                </div>
                <div>
                  <label className="label" htmlFor="end">End (s)</label>
                  <input id="end" type="number" className="input" value={end} onChange={(e) => onTimeChange('end', e.target.value)} />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <label className="flex items-center gap-2">
                  <input type="checkbox" checked={captions} onChange={(e) => setCaptions(e.target.checked)} />
                  <span className="text-sm">Auto-captions</span>
                </label>
                <label className="label" htmlFor="fx">Effect</label>
                <select id="fx" className="input w-40" value={effect} onChange={(e) => setEffect(e.target.value)}>
                  <option value="none">None</option>
                  <option value="grayscale">Grayscale</option>
                  <option value="contrast">High Contrast</option>
                </select>
              </div>
              <div className="text-xs text-gray-500">Ensure proper attribution and fair use compliance when clipping.</div>
            </div>
          </section>

          <section className="card" aria-labelledby="export">
            <h2 id="export" className="subheading">Export Options</h2>
            <div className="space-y-3">
              <div>
                <label className="label" htmlFor="captions">Caption Style</label>
                <select id="captions" className="input w-60">
                  <option>Bold White with Shadow</option>
                  <option>Kinetic Colors</option>
                  <option>Minimal Subtitles</option>
                </select>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-primary">Add to Scheduler</button>
                <button className="btn btn-secondary">Download Clip</button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
