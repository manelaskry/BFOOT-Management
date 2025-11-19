class ApiService {
  async getParties() {
    const response = await fetch('/api/parties');
    return response.json();
  }

  async createParty(name) {
    return fetch('/api/parties', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name }),
    });
  }

  async finishParty(id) {
    return fetch(`/api/parties/${id}/finish`, { method: 'PUT' });
  }

  async deleteParty(id) {
    return fetch(`/api/parties/${id}`, { method: 'DELETE' });
  }

  async getActivePartyCount() {
    const response = await fetch('/api/parties/count/active');
    const data = await response.json();
    return data.count;
  }

  async getMessages() {
    const response = await fetch('/api/messages');
    return response.json();
  }
}

class WebSocketService {
  constructor() {
    this.ws = null;
    this.handlers = {};
  }

  connect() {
    const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    this.ws = new WebSocket(`${protocol}//${window.location.host}`);

    this.ws.addEventListener('open', () => {
      console.log('WebSocket connected');
      if (this.handlers.connected) this.handlers.connected();
    });

    this.ws.addEventListener('message', (event) => {
      const data = JSON.parse(event.data);
      if (this.handlers[data.type]) {
        this.handlers[data.type](data);
      }
    });

    this.ws.addEventListener('close', () => {
      console.log('WebSocket disconnected - reconnecting in 3s');
      setTimeout(() => this.connect(), 3000);
    });

    this.ws.addEventListener('error', (error) => {
      console.error('WebSocket error:', error);
    });
  }

  on(eventType, handler) {
    this.handlers[eventType] = handler;
  }

  send(type, data) {
    if (this.ws && this.ws.readyState === WebSocket.OPEN) {
      this.ws.send(JSON.stringify({ type, ...data }));
    }
  }
}