"use client";
import Sidebar from '../../components/Sidebar';
import { Calendar, dateFnsLocalizer } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import 'react-big-calendar/lib/css/react-big-calendar.css';

const locales = { 'en-US': {} };
const localizer = dateFnsLocalizer({ format, parse, startOfWeek: () => startOfWeek(new Date(), { weekStartsOn: 1 }), getDay, locales });

const PLATFORMS = ['TikTok', 'YouTube Shorts'];

export default function SchedulingPage() {
  const [events, setEvents] = useState([]);
  const [platform, setPlatform] = useState('TikTok');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState('');
  const [date, setDate] = useState(() => new Date().toISOString().slice(0, 10));
  const [time, setTime] = useState('10:00');
  const [frequency, setFrequency] = useState('Twice Daily');
  const [thumb, setThumb] = useState(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem('schedule');
      if (raw) setEvents(JSON.parse(raw));
    } catch {}
  }, []);
  useEffect(() => {
    try { localStorage.setItem('schedule', JSON.stringify(events)); } catch {}
  }, [events]);

  function addEvent() {
    const dt = new Date(`${date}T${time}`);
    const evt = {
      id: Math.random().toString(36).slice(2),
      title: `${platform}: ${title || 'Untitled'}`,
      start: dt,
      end: new Date(dt.getTime() + 30 * 60 * 1000),
      resource: { platform, description, tags, thumbName: thumb?.name }
    };
    setEvents((e) => [...e, evt]);
  }

  async function saveToSheets() {
    const res = await fetch('/api/sheets', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ events }) });
    const json = await res.json();
    alert(json.message || 'Saved');
  }

  return (
    <div className="container-page">
      <Sidebar />
      <main className="main p-6" role="main">
        <h1 className="heading">Scheduling & Uploading</h1>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <section className="card xl:col-span-2" aria-labelledby="calendar">
            <h2 id="calendar" className="subheading">Calendar</h2>
            <div className="h-[640px] rounded-md border">
              <Calendar
                localizer={localizer}
                events={events}
                startAccessor="start"
                endAccessor="end"
                style={{ height: '100%', padding: 8 }}
              />
            </div>
          </section>

          <section className="card" aria-labelledby="details">
            <h2 id="details" className="subheading">Upload Details</h2>
            <div className="space-y-3">
              <div>
                <label className="label" htmlFor="platform">Platform</label>
                <select id="platform" className="input" value={platform} onChange={(e) => setPlatform(e.target.value)}>
                  {PLATFORMS.map((p) => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="label" htmlFor="title">Title</label>
                <input id="title" className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Catchy hook..." />
              </div>
              <div>
                <label className="label" htmlFor="desc">Description</label>
                <textarea id="desc" className="input min-h-[80px]" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Video description" />
              </div>
              <div>
                <label className="label" htmlFor="tags">Tags</label>
                <input id="tags" className="input" value={tags} onChange={(e) => setTags(e.target.value)} placeholder="#ai, #shorts" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label" htmlFor="date">Date</label>
                  <input id="date" type="date" className="input" value={date} onChange={(e) => setDate(e.target.value)} />
                </div>
                <div>
                  <label className="label" htmlFor="time">Time</label>
                  <input id="time" type="time" className="input" value={time} onChange={(e) => setTime(e.target.value)} />
                </div>
              </div>
              <div>
                <label className="label" htmlFor="freq">Frequency</label>
                <select id="freq" className="input" value={frequency} onChange={(e) => setFrequency(e.target.value)}>
                  <option>Twice Daily</option>
                  <option>Daily</option>
                  <option>Every Other Day</option>
                </select>
              </div>
              <div>
                <label className="label" htmlFor="thumb">Thumbnail</label>
                <input id="thumb" type="file" className="input" accept="image/*" onChange={(e) => setThumb(e.target.files?.[0] || null)} />
              </div>
              <div className="flex gap-2">
                <button className="btn btn-primary" onClick={addEvent}>Add to Calendar</button>
                <button className="btn btn-success" onClick={saveToSheets}>Save to Google Sheets</button>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
