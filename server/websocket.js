import { WebSocketServer } from 'ws';
import { createMessage } from './queries.js';

let wss;

export const initWebSocket = (server) => {
  wss = new WebSocketServer({ server });

  wss.on('connection', (ws) => {
    console.log('Nouveau client connecté');

    ws.on('message', async (data) => {
      try {
        const message = JSON.parse(data);
        
        if (message.type === 'message') {
          const savedMessage = await createMessage(message.username, message.content);
          
          broadcast({
            type: 'new_message',
            message: savedMessage
          });
          
          console.log(` Message from ${message.username}: ${message.content}`);
        }
      } catch (error) {
        console.error(' Error handling WebSocket message:', error.message);
      }
    });

    ws.on('close', () => {
      console.log('Client déconnecté');
    });

    ws.on('error', (error) => {
      console.error('WebSocket error:', error.message);
    });
  });

  console.log('WebSocket server initialized');
};

export const broadcast = (data) => {
  if (!wss) {
    console.error('WebSocket server not initialized');
    return;
  }

  const message = JSON.stringify(data);
  
  wss.clients.forEach((client) => {
    if (client.readyState === 1) { 
      client.send(message);
    }
  });
};