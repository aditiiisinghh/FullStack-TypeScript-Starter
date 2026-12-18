import type { Note, NoteInput } from '../shared/note';
async function request<T>(path: string, options?: RequestInit): Promise<T> {
  const response = await fetch('/api/notes' + path, { ...options, headers: { 'Content-Type': 'application/json' } });
  if (!response.ok) throw new Error('Request failed');
  return response.status === 204 ? undefined as T : response.json() as Promise<T>;
}
export const api = {
  list: () => request<Note[]>(''),
  create: (input: NoteInput) => request<Note>('', { method: 'POST', body: JSON.stringify(input) }),
  remove: (id: string) => request<void>('/' + encodeURIComponent(id), { method: 'DELETE' })
};
