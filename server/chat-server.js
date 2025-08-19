const WebSocket = require('ws');
const http = require('http');

class ChatServer {
  constructor() {
    this.server = http.createServer();
    this.wss = new WebSocket.Server({ 
      server: this.server,
      path: '/chat'
    });
    
    this.rooms = new Map(); // tokenAddress -> { clients: Set, messages: Array }
    this.setupWebSocket();
  }

  setupWebSocket() {
    this.wss.on('connection', (ws, req) => {
      console.log('New WebSocket connection');
      
      ws.on('message', (data) => {
        try {
          const message = JSON.parse(data.toString());
          this.handleMessage(ws, message);
        } catch (error) {
          console.error('Error parsing message:', error);
          ws.send(JSON.stringify({ type: 'error', message: 'Invalid message format' }));
        }
      });

      ws.on('close', () => {
        this.handleDisconnect(ws);
      });

      ws.on('error', (error) => {
        console.error('WebSocket error:', error);
      });
    });
  }

  handleMessage(ws, message) {
    const { type, payload } = message;

    switch (type) {
      case 'join':
        this.handleJoin(ws, payload);
        break;
      case 'message':
        this.handleChatMessage(ws, payload);
        break;
      case 'leave':
        this.handleLeave(ws, payload);
        break;
      default:
        ws.send(JSON.stringify({ type: 'error', message: 'Unknown message type' }));
    }
  }

  handleJoin(ws, { tokenAddress, user }) {
    if (!this.rooms.has(tokenAddress)) {
      this.rooms.set(tokenAddress, {
        clients: new Set(),
        messages: [],
        users: new Map()
      });
    }

    const room = this.rooms.get(tokenAddress);
    
    // Add client to room
    ws.tokenAddress = tokenAddress;
    ws.userId = user.id;
    room.clients.add(ws);
    room.users.set(user.id, { ...user, isOnline: true });

    // Send chat history
    ws.send(JSON.stringify({
      type: 'history',
      payload: {
        messages: room.messages.slice(-50), // Last 50 messages
        users: Array.from(room.users.values())
      }
    }));

    // Notify others about user joining
    this.broadcastToRoom(tokenAddress, {
      type: 'userJoined',
      payload: { user: { ...user, isOnline: true } }
    }, ws);

    console.log(`User ${user.username} joined room ${tokenAddress}`);
  }

  handleChatMessage(ws, { tokenAddress, message }) {
    const room = this.rooms.get(tokenAddress);
    if (!room || !room.clients.has(ws)) {
      ws.send(JSON.stringify({ type: 'error', message: 'Not in room' }));
      return;
    }

    const user = room.users.get(ws.userId);
    if (!user) {
      ws.send(JSON.stringify({ type: 'error', message: 'User not found' }));
      return;
    }

    const chatMessage = {
      id: this.generateId(),
      userId: user.id,
      username: user.username,
      message: message.trim(),
      timestamp: new Date().toISOString(),
      userColor: user.color,
      isPremium: user.isPremium,
      icon: user.icon
    };

    // Basic message validation
    if (chatMessage.message.length === 0 || chatMessage.message.length > 500) {
      ws.send(JSON.stringify({ type: 'error', message: 'Message too long or empty' }));
      return;
    }

    // Store message
    room.messages.push(chatMessage);
    
    // Keep only last 200 messages in memory
    if (room.messages.length > 200) {
      room.messages = room.messages.slice(-200);
    }

    // Broadcast to all clients in room
    this.broadcastToRoom(tokenAddress, {
      type: 'newMessage',
      payload: { message: chatMessage }
    });

    console.log(`Message from ${user.username} in ${tokenAddress}: ${chatMessage.message}`);
  }

  handleLeave(ws, { tokenAddress }) {
    this.removeFromRoom(ws, tokenAddress);
  }

  handleDisconnect(ws) {
    if (ws.tokenAddress) {
      this.removeFromRoom(ws, ws.tokenAddress);
    }
  }

  removeFromRoom(ws, tokenAddress) {
    const room = this.rooms.get(tokenAddress);
    if (!room) return;

    room.clients.delete(ws);
    
    if (ws.userId && room.users.has(ws.userId)) {
      const user = room.users.get(ws.userId);
      room.users.delete(ws.userId);

      // Notify others about user leaving
      this.broadcastToRoom(tokenAddress, {
        type: 'userLeft',
        payload: { userId: ws.userId }
      });

      console.log(`User ${user.username} left room ${tokenAddress}`);
    }

    // Clean up empty rooms
    if (room.clients.size === 0) {
      this.rooms.delete(tokenAddress);
      console.log(`Room ${tokenAddress} cleaned up`);
    }
  }

  broadcastToRoom(tokenAddress, message, excludeWs = null) {
    const room = this.rooms.get(tokenAddress);
    if (!room) return;

    const messageStr = JSON.stringify(message);
    room.clients.forEach(client => {
      if (client !== excludeWs && client.readyState === WebSocket.OPEN) {
        client.send(messageStr);
      }
    });
  }

  generateId() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  start(port = 8080) {
    this.server.listen(port, () => {
      console.log(`Chat server running on port ${port}`);
    });
  }
}

// Start server
const chatServer = new ChatServer();
chatServer.start(8080);

module.exports = ChatServer;