class BabyFootManager {
  constructor() {
    this.api = new ApiService();
    this.ws = new WebSocketService();
    
    this.parties = [];
    this.messages = [];
    this.nickname = this.loadNickname();
    
    this.init();
  }

  loadNickname() {
    let stored = localStorage.getItem('babyfoot_nickname');
    if (stored) return stored;
    
    const adjectives = ['Cool', 'Fast', 'Smart', 'Lucky', 'Happy', 'Wild', 'Brave', 'Swift'];
    const animals = ['Fox', 'Wolf', 'Tiger', 'Eagle', 'Lion', 'Bear', 'Hawk', 'Puma'];
    
    const nickname = `${adjectives[Math.floor(Math.random() * adjectives.length)]}` +
                     `${animals[Math.floor(Math.random() * animals.length)]}` +
                     `${Math.floor(Math.random() * 100)}`;
    
    localStorage.setItem('babyfoot_nickname', nickname);
    return nickname;
  }

  init() {
    this.setupEventListeners();
    this.setupWebSocket();
    this.loadInitialData();
    this.initNicknameInput();
  }

  setupEventListeners() {
    document.getElementById('createBtn').addEventListener('click', () => this.showCreateForm());
    document.getElementById('cancelBtn').addEventListener('click', () => this.hideCreateForm());
    document.getElementById('submitBtn').addEventListener('click', () => this.createParty());
    document.getElementById('partyName').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.createParty();
    });

    document.getElementById('partiesList').addEventListener('click', (e) => {
      const btn = e.target.closest('button');
      if (!btn) return;
      
      const action = btn.dataset.action;
      const id = parseInt(btn.dataset.partyId);
      
      if (action === 'finish') this.finishParty(id);
      if (action === 'delete') this.deleteParty(id);
    });

    document.getElementById('sendBtn').addEventListener('click', () => this.sendMessage());
    document.getElementById('messageInput').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') this.sendMessage();
    });
  }

  initNicknameInput() {
    const input = document.getElementById('nicknameInput');
    input.value = this.nickname;
    
    input.addEventListener('blur', () => {
      const newNick = input.value.trim();
      if (newNick && newNick !== this.nickname) {
        const oldNick = this.nickname;
        this.nickname = newNick;
        localStorage.setItem('babyfoot_nickname', this.nickname);
        
        this.ws.send('message', {
          username: 'Système',
          content: `${oldNick} est maintenant ${this.nickname}`,
        });
      } else {
        input.value = this.nickname;
      }
    });
  }

  setupWebSocket() {
    this.ws.connect();
    
    this.ws.on('connected', () => {
      this.ws.send('message', {
        username: 'Système',
        content: `${this.nickname} a rejoint le chat 👋`,
      });
    });

    this.ws.on('party_created', (data) => {
      this.parties.unshift(data.party);
      this.renderParties();
      this.updateCounter();
    });

    this.ws.on('party_finished', (data) => {
      const party = this.parties.find(p => p.id === data.party.id);
      if (party) {
        party.status = 'finished';
        this.renderParties();
        this.updateCounter();
      }
    });

    this.ws.on('party_deleted', (data) => {
      this.parties = this.parties.filter(p => p.id !== parseInt(data.partyId));
      this.renderParties();
      this.updateCounter();
    });

    this.ws.on('new_message', (data) => {
      this.messages.push(data.message);
      this.renderMessages();
    });
  }

  async loadInitialData() {
    try {
      this.parties = await this.api.getParties();
      this.renderParties();
      
      this.messages = await this.api.getMessages();
      this.renderMessages();
      
      await this.updateCounter();
    } catch (error) {
      console.error('Error loading data:', error);
    }
  }

  async createParty() {
    const name = document.getElementById('partyName').value.trim();
    if (!name) return;

    try {
      await this.api.createParty(name);
      this.hideCreateForm();
      document.getElementById('partyName').value = '';
    } catch (error) {
      console.error('Error creating party:', error);
    }
  }

  async finishParty(id) {
    try {
      await this.api.finishParty(id);
    } catch (error) {
      console.error('Error finishing party:', error);
    }
  }

  async deleteParty(id) {
    if (!confirm('Êtes-vous sûr ?')) return;
    try {
      await this.api.deleteParty(id);
    } catch (error) {
      console.error('Error deleting party:', error);
    }
  }

  sendMessage() {
    const input = document.getElementById('messageInput');
    const content = input.value.trim();
    if (!content) return;

    this.ws.send('message', {
      username: this.nickname,
      content,
    });

    input.value = '';
  }

  async updateCounter() {
    try {
      const count = await this.api.getActivePartyCount();
      UI.updateCounter(count);
    } catch (error) {
      console.error('Error updating counter:', error);
    }
  }

  renderParties() {
    const container = document.getElementById('partiesList');
    UI.renderParties(this.parties, container);
  }

  renderMessages() {
    const container = document.getElementById('messagesContainer');
    UI.renderMessages(this.messages, container);
  }

  showCreateForm() {
    document.getElementById('createForm').style.display = 'flex';
    document.getElementById('partyName').focus();
  }

  hideCreateForm() {
    document.getElementById('createForm').style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  const manager = new BabyFootManager();
});
