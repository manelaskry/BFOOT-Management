import dotenv from 'dotenv';
import express from 'express';
import http from 'http';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

import { initDB, getParties, getActivePartyCount, createParty, finishParty, deleteParty, getMessages } from './queries.js';
import { initWebSocket, broadcast } from './websocket.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const server = http.createServer(app);

initWebSocket(server);

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '../public')));

try {
  await initDB();
} catch (error) {
  console.error('Fatal error initializing database:', error.message);
  process.exit(1);
}


app.get('/api/parties', async (req, res) => {
  try {
    const parties = await getParties();
    res.json(parties);
  } catch (error) {
    console.error('Error fetching parties:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/parties/count/active', async (req, res) => {
  try {
    const count = await getActivePartyCount();
    res.json({ count });
  } catch (error) {
    console.error('Error fetching party count:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/parties', async (req, res) => {
  const { name } = req.body;
  
  if (!name || name.trim() === '') {
    return res.status(400).json({ error: 'Party name is required' });
  }

  try {
    const party = await createParty(name);
    broadcast({ type: 'party_created', party });
    res.json(party);
  } catch (error) {
    console.error('Error creating party:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/parties/:id/finish', async (req, res) => {
  const { id } = req.params;

  try {
    const party = await finishParty(id);
    broadcast({ type: 'party_finished', party });
    res.json(party);
  } catch (error) {
    console.error('Error finishing party:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/parties/:id', async (req, res) => {
  const { id } = req.params;

  try {
    await deleteParty(id);
    broadcast({ type: 'party_deleted', partyId: id });
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting party:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/messages', async (req, res) => {
  try {
    const messages = await getMessages();
    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error.message);
    res.status(500).json({ error: error.message });
  }
});

app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`WebSocket ready at ws://localhost:${PORT}`);
});
