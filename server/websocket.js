import { WebSocketServer } from 'ws';

let wss;

export const initWebSocket = (server) => {
  wss = new WebSocketServer({ server });

  wss.on('connection', (ws) => {
    console.log('Nouveau client connecté');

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