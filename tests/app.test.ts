import test from 'node:test';
import assert from 'node:assert/strict';
import { createApp, type NoteStore } from '../server/app.js';
import { noteInput, type Note } from '../shared/note.js';
test('note schema trims and rejects empty titles', () => {
  assert.equal(noteInput.parse({ title: ' Hi ', body: '' }).title, 'Hi');
  assert.equal(noteInput.safeParse({ title: '', body: '' }).success, false);
});
test('notes API lifecycle', async () => {
  const notes: Note[] = [];
  const store: NoteStore = { list: async () => notes, create: async input => { const note = { ...input, id: String(notes.length + 1) }; notes.push(note); return note; }, remove: async id => { const i = notes.findIndex(n => n.id === id); if (i < 0) return false; notes.splice(i, 1); return true; } };
  const server = createApp(store).listen(0, '127.0.0.1');
  await new Promise<void>(resolve => server.once('listening', resolve));
  const address = server.address();
  assert.ok(address && typeof address !== 'string');
  const url = `http://127.0.0.1:${address.port}/api/notes`;
  try {
    const post = (body: unknown) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    assert.equal((await post({ title: '', body: '' })).status, 400);
    const response = await post({ title: 'Read', body: 'Chapter 1' });
    assert.equal(response.status, 201);
    const note = await response.json() as Note;
    assert.equal((await (await fetch(url)).json() as Note[]).length, 1);
    assert.equal((await fetch(url + '/' + note.id, { method: 'DELETE' })).status, 204);
    assert.equal((await fetch(url + '/' + note.id, { method: 'DELETE' })).status, 404);
  } finally { server.close(); }
});
