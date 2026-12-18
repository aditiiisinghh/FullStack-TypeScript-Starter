import express, { type ErrorRequestHandler } from 'express';
import { noteInput, type Note, type NoteInput } from '../shared/note.js';
export interface NoteStore {
  list(): Promise<Note[]>;
  create(input: NoteInput): Promise<Note>;
  remove(id: string): Promise<boolean>;
}
export function createApp(store: NoteStore) {
  const app = express();
  app.use(express.json());
  app.get('/api/notes', async (_req, res) => { res.json(await store.list()); });
  app.post('/api/notes', async (req, res) => {
    const parsed = noteInput.safeParse(req.body);
    if (!parsed.success) { res.status(400).json({ error: 'Invalid note', details: parsed.error.flatten() }); return; }
    res.status(201).json(await store.create(parsed.data));
  });
  app.delete('/api/notes/:id', async (req, res) => {
    if (await store.remove(req.params.id)) res.status(204).end();
    else res.status(404).json({ error: 'Note not found' });
  });
  const errors: ErrorRequestHandler = (error, _req, res, _next) => { res.status(error.status ?? 500).json({ error: 'Request failed' }); };
  app.use(errors);
  return app;
}
