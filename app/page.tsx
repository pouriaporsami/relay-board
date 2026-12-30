'use client';
import React, { useState, useEffect, useRef } from 'react';
function useSaved<T>(key: string, initial: T) {
    const [data, set] = useState(initial);
    const [ready, mark] = useState(false);
    useEffect(() => { try {
        const raw = localStorage.getItem(key);
        if (raw)
            set(JSON.parse(raw));
    }
    catch { } mark(true); }, [key]);
    useEffect(() => { if (ready)
        try {
            localStorage.setItem(key, JSON.stringify(data));
        }
        catch { } }, [ready, key, data]);
    return [data, set] as const;
}
const cash = (n: number) => '$' + n.toLocaleString('en-US', { maximumFractionDigits: 2 });
const lanes = ['Backlog', 'In progress', 'Done'];
const seed = ['Audit focus order', 'Write the release notes', 'Design the payment step', 'Test mobile navigation', 'Document color tokens', 'Review checkout errors'].map((name, i) => ({ name, id: String(i), status: i % 3, level: ['High', 'Normal', 'Low'][i % 3] }));
export default function App() {
    const [tasks, set] = useSaved('relay-2', seed), [name, type] = useState(''), [level, priority] = useState('Normal'), [edit, select] = useState(''), [query, find] = useState('');
    const move = (id: string, status: number) => set(old => old.map(t => t.id === id ? { ...t, status } : t));
    function clear() { type(''); select(''); priority('Normal'); }
    return <main>
<header>
<strong>Relay</strong>
<input aria-label="Filter" placeholder="Filter tasks" style={{ maxWidth: 260 }} value={query} onChange={e => find(e.target.value)}/>
</header>
<h1>Launch board</h1>
<p>{tasks.filter(t => t.status === 2).length} of {tasks.length} completed · Drag a card or use its status menu.</p>
    <form onSubmit={e => { e.preventDefault(); if (!name.trim())
        return; set(edit ? tasks.map(t => t.id === edit ? { ...t, name: name.trim(), level } : t) : [...tasks, { id: crypto.randomUUID(), name: name.trim(), level, status: 0 }]); clear(); find(''); }}>
<input aria-label="Task" placeholder="What needs doing?" required maxLength={120} value={name} onChange={e => type(e.target.value)}/>
<select aria-label="Priority" value={level} onChange={e => priority(e.target.value)}>
<option>High</option>
<option>Normal</option>
<option>Low</option></select>
<button className="primary">{edit ? 'Save changes' : 'Add task'}</button>{edit && <button type="button" onClick={clear}>Cancel</button>}</form>
    <div className="grid board">{lanes.map((lane, i) => <article className="lane" key={lane} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); move(e.dataTransfer.getData('text/plain'), i); }}>
<h3>{lane} · {tasks.filter(t => t.status === i).length}</h3>{tasks.filter(t => t.status === i && t.name.toLowerCase().includes(query.toLowerCase())).map(t => <div key={t.id} className="task" draggable onDragStart={e => e.dataTransfer.setData('text/plain', t.id)}>
<small className="tag" style={{ background: t.level === 'High' ? '#ffd9ce' : t.level === 'Low' ? '#ede5ff' : '#d3eee6' }}>{t.level}</small>
<h3 className="line">{t.name}</h3>
<div className="row">
<select aria-label={'Status of ' + t.name} value={i} onChange={e => move(t.id, +e.target.value)}>{lanes.map((l, j) => <option key={l} value={j}>{l}</option>)}</select>
<button onClick={() => { type(t.name); priority(t.level); select(t.id); }}>Edit</button>
<button onClick={() => { if (edit === t.id)
        clear(); set(tasks.filter(x => x.id !== t.id)); }}>Delete</button>
</div>
</div>)}</article>)}</div>
</main>;
}
