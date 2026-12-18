import { useEffect, useState, type FormEvent } from 'react';
import { createRoot } from 'react-dom/client';
import type { Note } from '../shared/note';
import { api } from './api';
import './style.css';
function NoteCard({ note, onRemove }: { note: Note; onRemove: (id: string) => void }) {
  return <article><h2>{note.title}</h2><p>{note.body}</p><button onClick={() => onRemove(note.id)}>Delete</button></article>;
}
function App() {
  const [notes, setNotes] = useState<Note[]>([]), [title, setTitle] = useState(''), [body, setBody] = useState(''), [error, setError] = useState('');
  async function refresh() { try { setNotes(await api.list()); setError(''); } catch { setError('Could not load notes'); } }
  useEffect(() => { void refresh(); }, []);
  async function submit(event: FormEvent) { event.preventDefault(); try { await api.create({ title, body }); setTitle(''); setBody(''); await refresh(); } catch { setError('Could not create note'); } }
  async function remove(id: string) { try { await api.remove(id); await refresh(); } catch { setError('Could not delete note'); } }
  return <main><h1>TypeScript Notes</h1><form onSubmit={submit}>
    <label>Title<input value={title} onChange={e => setTitle(e.target.value)} maxLength={120} required /></label>
    <label>Body<textarea value={body} onChange={e => setBody(e.target.value)} maxLength={5000}/></label><button>Create note</button>
  </form>{error && <p role="alert">{error}</p>}<section>{notes.map(note => <NoteCard key={note.id} note={note} onRemove={remove}/>)}</section></main>;
}
createRoot(document.getElementById('root')!).render(<App/>);
