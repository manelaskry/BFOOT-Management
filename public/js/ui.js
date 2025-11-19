class UI {
  static renderParties(parties, container) {
    container.innerHTML = '';

    if (parties.length === 0) {
      const emptyState = document.createElement('p');
      emptyState.className = 'empty-state';
      emptyState.textContent = 'Aucune partie pour le moment';
      container.appendChild(emptyState);
      return;
    }

    const fragment = document.createDocumentFragment();
    parties.forEach(party => {
      fragment.appendChild(UI.createPartyElement(party));
    });
    container.appendChild(fragment);
  }

  static createPartyElement(party) {
    const item = document.createElement('div');
    item.className = `party-item ${party.status}`;

    // Info
    const info = document.createElement('div');
    info.className = 'party-info';

    const name = document.createElement('div');
    name.className = 'party-name';
    name.textContent = party.name;

    const time = document.createElement('div');
    time.className = 'party-time';
    time.textContent = new Date(party.created_at).toLocaleString('fr-FR');

    info.appendChild(name);
    info.appendChild(time);

    const status = document.createElement('span');
    status.className = `party-status ${party.status}`;
    status.textContent = party.status === 'active' ? 'En cours' : 'Terminée';

    const actions = document.createElement('div');
    actions.className = 'party-actions';

    if (party.status === 'active') {
      const finishBtn = document.createElement('button');
      finishBtn.className = 'btn btn-success';
      finishBtn.textContent = 'Terminer';
      finishBtn.dataset.partyId = party.id;
      finishBtn.dataset.action = 'finish';
      actions.appendChild(finishBtn);
    }

    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'btn btn-danger';
    deleteBtn.textContent = 'Supprimer';
    deleteBtn.dataset.partyId = party.id;
    deleteBtn.dataset.action = 'delete';
    actions.appendChild(deleteBtn);

    item.appendChild(info);
    item.appendChild(status);
    item.appendChild(actions);

    return item;
  }

  static renderMessages(messages, container) {
    container.innerHTML = '';

    const fragment = document.createDocumentFragment();
    messages.forEach(msg => {
      fragment.appendChild(UI.createMessageElement(msg));
    });

    container.appendChild(fragment);
    container.scrollTop = container.scrollHeight;
  }

  static createMessageElement(msg) {
    const isSystemMessage = msg.username === 'Système';
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isSystemMessage ? 'system-message' : ''}`;

    const author = document.createElement('div');
    author.className = 'message-author';
    author.textContent = msg.username;

    const content = document.createElement('div');
    content.className = 'message-content';
    content.textContent = msg.content;

    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = new Date(msg.created_at).toLocaleTimeString('fr-FR');

    messageDiv.appendChild(author);
    messageDiv.appendChild(content);
    messageDiv.appendChild(time);

    return messageDiv;
  }

  static updateCounter(count) {
    const counter = document.getElementById('activeCounter');
    if (counter) counter.textContent = count;
  }
}
