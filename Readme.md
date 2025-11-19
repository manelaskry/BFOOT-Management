# BabyFoot Manager

A real-time babyfoot game manager with live chat using Node.js, Express, WebSocket, and PostgreSQL.

## Features

### Party Management
- **Create parties** with custom names
- **Real-time updates** across all connected clients via WebSocket
- **Party status tracking** (active/finished)
- **Active party counter** displayed in real-time
- **Finish or delete** parties with instant synchronization

### Live Chat System (Bonus Feature)
A fully functional real-time chat system where:
- Each browser tab/window creates a **unique user session**
- **Auto-generated nicknames** (exemple "CoolFox42", "BraveTiger89") assigned to each user
- Users can **change their nickname** anytime by editing the input field
- **System notifications** when users join or change nicknames
- All messages are **synchronized in real-time** across all connected tabs
- **Persistent chat history** stored in PostgreSQL
- Messages include **username, content, and timestamp**

This allows multiple people (or the same person in different tabs) to chat together while managing foosball games

## Project Structure
```
babyfoot/
├── server/
│   ├── server.js         # Main Express serve+ API routes
│   ├── db.js             # PostgreSQL connection pool
│   ├── queries.js        # Database query functions (parties & messages)
│   └── websocket.js      # WebSocket handlers for real-time events
├── public/
│   ├── js/
│   │   ├── app.js        # Main client-side logic & manager
│   │   ├── services.js   # API & WebSocket service classes
│   │   └── ui.js         # UI rendering functions
│   ├── index.html        # Frontend interface
│   └── styles.css        # Styling
├── node_modules/         # Dependencies 
├── .env                  # Environment variables
├── .gitignore            # Git ignore rules
├── package.json          # Dependencies & scripts
└── package-lock.json     # Dependency lock file
```

## Setup

1. **Clone the repository:**
```bash
   git clone https://github.com/manelaskry/BFOOT-Management.git
   cd babyfoot-manager
```

2. **Install dependencies:**
```bash
   npm install
```

3. **Configure environment variables** in `.env`:
```env
   DB_USER=postgres
   DB_PASSWORD=your_password
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=babyfoot_manager
   PORT=3000
   NODE_ENV=development
```
4. **Run the PostgreSQL connection command**

Use the following command to connect as the **postgres** user:

    \`\`\`bash
    psql -U postgres
    \`\`\`

5. **Create database**:
   \`\`\`sql
   CREATE DATABASE babyfoot_manager;
   \`\`\`

6. **Start the server:**
   \`\`\`bash
   npm start
   \`\`\`


7. **Open in browser:**
   Navigate to `http://localhost:3000`

## Technology Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **PostgreSQL** - Relational database
- **WebSocket (ws)** - Real-time bidirectional communication
- **dotenv** - Environment variable management

### Frontend
- **Vanilla JavaScript** (ES6+) - No framework dependencies
- **WebSocket API** - Real-time updates
- **Fetch API** - HTTP requests
- **CSS3** - Modern styling


## API Endpoints

- `GET /api/parties` - Get all parties
- `GET /api/parties/count/active` - Get active party count
- `POST /api/parties` - Create a new party
- `PUT /api/parties/:id/finish` - Finish a party
- `DELETE /api/parties/:id` - Delete a party
- `GET /api/messages` - Get all messages

## Environment Variables

| Variable | Default | Description |
|----------|---------|-------------|
| DB_USER | postgres | PostgreSQL user |
| DB_PASSWORD | password | PostgreSQL password |
| DB_HOST | localhost | Database host |
| DB_PORT | 5432 | Database port |
| DB_NAME | babyfoot_manager | Database name |
| PORT | 3000 | Server port |
| NODE_ENV | development | Environment |



## Usage Guide

### Managing Parties
1. Click **"Nouvelle partie"** button
2. Enter a party name
3. Press Enter or click **Créer**
4. Party appears in the list with "En cours" status
5. Click **"Terminer"** to finish a party
6. Click **"Supprimer"** to delete a party (with confirmation)

### Using the Chat
1. Your nickname is auto-generated when you first load the page
2. Type a message in the chat input
3. Press Enter or click Send
4. Your message appears for all connected users
5. Click on your nickname at the top to change it
6. System notifications show when users join or change names

### Multi-Tab Collaboration
- Open the app in multiple browser tabs
- Each tab gets its own nickname, it is generated automatically, I propose many nicknames in the code and you can change your nickname anytime (a notification will be sent from the system in the chat)
- All tabs see real-time updates for parties and chat

## 🚧 Future Enhancements

- [ ] User authentication system
- [ ] Score tracking for each party
- [ ] Player statistics and leaderboards
- [ ] Match history with detailed results
- [ ] Push notifications
- [ ] Message reactions and emojis


## BabyFoot Manager – UI Preview

Below are visual previews of the main features of the BabyFoot Manager app.  
All screenshots are stored inside the `ui-bf/` folder.

---

### Create a Game (Partie)

This screenshot shows the interface where a user creates a new babyfoot match.

![Create Partie](./ui-bf/cree.jpg)

---

### Finish a Game (Terminer une Partie)

When a game is completed, the user can mark it as finished.

![Finish Partie](./ui-bf/terminer.jpg)

---

### Delete a Game (Supprimer une Partie)

A game can also be removed from the list.

![Delete Partie](./ui-bf/supprimer.jpg)

---

## Chat System Preview

### Sending a Message as a User

This screenshot shows a user sending a message in the chat panel.

![Send Message](./ui-bf/envoyer_msg.jpg)

---

### 🧑‍💻 Message from a New User (New Browser Session)

This screenshot shows a new person (new browser tab) joining and sending a message in real time.

![New User Message](./ui-bf/new-user.jpg)
