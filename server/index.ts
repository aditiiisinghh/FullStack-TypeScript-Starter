import { MongoClient, ObjectId } from 'mongodb';
import { createApp, type NoteStore } from './app.js';
import type { NoteInput } from '../shared/note.js';
const client = new MongoClient(process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017');
await client.connect();
const notes = client.db(process.env.MONGODB_DB ?? 'ts_starter').collection<NoteInput>('notes');
const store: NoteStore = {
  list: async () => (await notes.find().sort({ _id: -1 }).toArray()).map(n => ({ id: n._id.toHexString(), title: n.title, body: n.body })),
  create: async input => { const result = await notes.insertOne(input); return { ...input, id: result.insertedId.toHexString() }; },
  remove: async id => ObjectId.isValid(id) && (await notes.deleteOne({ _id: new ObjectId(id) })).deletedCount > 0
};
createApp(store).listen(Number(process.env.PORT ?? 3002), '127.0.0.1', () => console.log('Notes API ready'));
