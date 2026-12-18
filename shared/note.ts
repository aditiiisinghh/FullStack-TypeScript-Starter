import { z } from 'zod';
export const noteInput = z.object({ title: z.string().trim().min(1).max(120), body: z.string().trim().max(5000) });
export type NoteInput = z.infer<typeof noteInput>;
export type Note = NoteInput & { id: string };
