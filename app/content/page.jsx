"use client";
import Sidebar from '../../components/Sidebar';
import { useEffect, useMemo, useRef, useState } from 'react';
import Editor from 'react-simple-code-editor';
import Prism from 'prismjs';
import 'prismjs/themes/prism.css';

const tones = ['Informative', 'Casual', 'Humorous', 'Inspirational'];

export default function ContentPage() {
  const [trend, setTrend] = useState('');
  const [tone, setTone] = useState('Informative');
  const [length, setLength] = useState(60);
  const [audience, setAudience] = useState('General');
  const [script, setScript] = useState('');
  const [loading, setLoading] = useState(false);
  const [visualStyle, setVisualStyle] = useState('Modern Clean');
  const [previewUrl, setPreviewUrl] = useState('');
  const videoRef = useRef(null);

  useEffect(() => {
    const s = typeof window !== 'undefined' ? localStorage.getItem('selectedTrend') : '';
    if (s) setTrend(s);
  }, []);

  async function generate() {
    setLoading(true);
    try {
      const res = await fetch('/api/generate-script', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ trend, tone, length, audience })
      });
      const json = await res.json();
      setScript(json.script || '');
    } finally {
      setLoading(false);
    }
  }

  async function previewLovo() {
    setLoading(true);
    try {
      const res = await fetch('/api/lovoart/preview', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ script, visualStyle })
      });
      const json = await res.json();
      setPreviewUrl(json.previewUrl || '');
    } finally {
      setLoading(false);
    }
  }

  const highlighted = useMemo(() => Prism.highlight(script, Prism.languages.markup, 'markup'), [script]);

  return (
    <div className="container-page">
      <Sidebar />
      <main className="main p-6">
        <h1 className="heading">Content Creation</h1>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <section className="card" aria-labelledby="inputs">
            <h2 id="inputs" className="subheading">Script Generator</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
              <div>
                <label className="label" htmlFor="trend">Selected Trend</label>
                <input id="trend" className="input" value={trend} onChange={(e) => setTrend(e.target.value)} placeholder="e.g., AI Video Tools" />
              </div>
              <div>
                <label className="label" htmlFor="tone">Tone</label>
                <select id="tone" className="input" value={tone} onChange={(e) => setTone(e.target.value)}>
                  {tones.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="length">Length (seconds)</label>
                <input id="length" type="number" className="input" min={15} max={180} value={length} onChange={(e) => setLength(Number(e.target.value))} />
              </div>
              <div>
                <label className="label" htmlFor="audience">Target Audience</label>
                <input id="audience" className="input" value={audience} onChange={(e) => setAudience(e.target.value)} placeholder="e.g., Creators, Students" />
              </div>
            </div>
            <div className="mt-3 flex gap-2">
              <button className="btn btn-primary" onClick={generate} disabled={loading || !trend} aria-busy={loading}>Generate Script</button>
              <button className="btn btn-secondary" onClick={() => setScript('')} disabled={loading}>Clear</button>
            </div>
            <div className="mt-4" aria-live="polite">
              <label className="label mb-1">Generated Script</label>
              <Editor
                value={script}
                onValueChange={setScript}
                highlight={() => highlighted}
                padding={12}
                textareaId="script-editor"
                aria-label="Script editor"
                className="rounded-md border min-h-[220px] font-mono text-sm"
                style={{ background: '#fff' }}
              />
            </div>
          </section>

          <section className="card" aria-labelledby="visuals">
            <h2 id="visuals" className="subheading">Visual Preview (LovoArt)</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="label" htmlFor="vstyle">Visual Style</label>
                <input id="vstyle" className="input" value={visualStyle} onChange={(e) => setVisualStyle(e.target.value)} />
              </div>
              <div className="flex items-end">
                <button className="btn btn-success" onClick={previewLovo} disabled={!script || loading}>Preview Video</button>
              </div>
            </div>
            <div className="mt-4">
              {previewUrl ? (
                <video ref={videoRef} src={previewUrl} controls className="w-full rounded-md border" aria-label="Generated preview video" />
              ) : (
                <div className="h-48 border rounded-md flex items-center justify-center text-gray-500">No preview yet</div>
              )}
              <p className="text-xs text-gray-500 mt-2">Preview uses placeholder results if LovoArt is not configured.</p>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
