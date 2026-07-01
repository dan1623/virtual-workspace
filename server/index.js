const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
require('dotenv').config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:3000',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// Store active users and messages
const users = new Map();
const messages = [];
const tasks = [];

// Socket.IO connection handling
io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  // User joins
  socket.on('user_join', (userData) => {
    users.set(socket.id, { id: socket.id, ...userData, joinedAt: new Date() });
    io.emit('users_update', Array.from(users.values()));
    io.emit('notification', { 
      message: `${userData.name} joined the workspace! 🎉`,
      type: 'join'
    });
  });

  // Chat message
  socket.on('send_message', (data) => {
    const message = {
      id: Date.now(),
      userId: socket.id,
      userName: data.userName,
      avatar: data.avatar,
      text: data.text,
      timestamp: new Date(),
      emoji: data.emoji || '💬'
    };
    messages.push(message);
    io.emit('receive_message', message);
  });

  // Task update
  socket.on('add_task', (task) => {
    const newTask = {
      id: Date.now(),
      ...task,
      createdBy: socket.id,
      createdAt: new Date()
    };
    tasks.push(newTask);
    io.emit('tasks_update', tasks);
  });

  socket.on('update_task', (updatedTask) => {
    const index = tasks.findIndex(t => t.id === updatedTask.id);
    if (index !== -1) {
      tasks[index] = updatedTask;
      io.emit('tasks_update', tasks);
    }
  });

  socket.on('delete_task', (taskId) => {
    const index = tasks.findIndex(t => t.id === taskId);
    if (index !== -1) {
      tasks.splice(index, 1);
      io.emit('tasks_update', tasks);
    }
  });

  // User status update
  socket.on('update_status', (status) => {
    if (users.has(socket.id)) {
      const user = users.get(socket.id);
      user.status = status;
      io.emit('users_update', Array.from(users.values()));
    }
  });

  // Disconnect
  socket.on('disconnect', () => {
    const user = users.get(socket.id);
    if (user) {
      users.delete(socket.id);
      io.emit('users_update', Array.from(users.values()));
      io.emit('notification', { 
        message: `${user.name} left the workspace 👋`,
        type: 'leave'
      });
    }
    console.log('User disconnected:', socket.id);
  });
});

// REST API endpoints
app.get('/api/users', (req, res) => {
  res.json(Array.from(users.values()));
});

app.get('/api/messages', (req, res) => {
  res.json(messages);
});

app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
