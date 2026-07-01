import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './App.css';
import Dashboard from './components/Dashboard';
import Chat from './components/Chat';
import TaskBoard from './components/TaskBoard';
import UserList from './components/UserList';
import Notifications from './components/Notifications';

const socket = io(process.env.REACT_APP_SERVER_URL || 'http://localhost:5000');

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [users, setUsers] = useState([]);
  const [messages, setMessages] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [notifications, setNotifications] = useState([]);

  // Join workspace
  useEffect(() => {
    const savedName = localStorage.getItem('userName');
    const savedAvatar = localStorage.getItem('userAvatar');
    
    if (!savedName) {
      const name = prompt('Welcome to Cute Workspace! 🌸\n\nWhat\'s your name?') || 'Anonymous';
      localStorage.setItem('userName', name);
    }
    
    if (!savedAvatar) {
      const avatars = ['🐰', '🐱', '🦊', '🐻', '🐨', '🦋', '🌸', '🍓'];
      const avatar = avatars[Math.floor(Math.random() * avatars.length)];
      localStorage.setItem('userAvatar', avatar);
    }

    const userName = localStorage.getItem('userName');
    const userAvatar = localStorage.getItem('userAvatar');
    
    setCurrentUser({ name: userName, avatar: userAvatar });
    
    socket.emit('user_join', { name: userName, avatar: userAvatar });

    return () => {
      socket.disconnect();
    };
  }, []);

  // Listen for updates
  useEffect(() => {
    socket.on('users_update', setUsers);
    socket.on('receive_message', (message) => {
      setMessages(prev => [...prev, message]);
    });
    socket.on('tasks_update', setTasks);
    socket.on('notification', (notif) => {
      setNotifications(prev => [...prev, { id: Date.now(), ...notif }]);
      setTimeout(() => {
        setNotifications(prev => prev.slice(1));
      }, 3000);
    });

    return () => {
      socket.off('users_update');
      socket.off('receive_message');
      socket.off('tasks_update');
      socket.off('notification');
    };
  }, []);

  if (!currentUser) return <div className="loading">✨ Loading workspace...</div>;

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <div className="header-content">
            <div className="logo">
              <span className="logo-emoji">🌸</span>
              <h1>Cute Workspace</h1>
            </div>
            <div className="user-info">
              <span className="user-avatar">{currentUser.avatar}</span>
              <span className="user-name">{currentUser.name}</span>
            </div>
          </div>
        </header>

        <div className="main-layout">
          <aside className="sidebar">
            <nav className="nav">
              <button 
                className={`nav-btn ${activeTab === 'dashboard' ? 'active' : ''}`}
                onClick={() => setActiveTab('dashboard')}
              >
                📊 Dashboard
              </button>
              <button 
                className={`nav-btn ${activeTab === 'tasks' ? 'active' : ''}`}
                onClick={() => setActiveTab('tasks')}
              >
                ✅ Tasks
              </button>
              <button 
                className={`nav-btn ${activeTab === 'chat' ? 'active' : ''}`}
                onClick={() => setActiveTab('chat')}
              >
                💬 Chat
              </button>
              <button 
                className={`nav-btn ${activeTab === 'people' ? 'active' : ''}`}
                onClick={() => setActiveTab('people')}
              >
                👥 People ({users.length})
              </button>
            </nav>
          </aside>

          <main className="content">
            {activeTab === 'dashboard' && (
              <Dashboard currentUser={currentUser} tasks={tasks} users={users} />
            )}
            {activeTab === 'tasks' && (
              <TaskBoard 
                tasks={tasks} 
                socket={socket} 
                currentUser={currentUser}
              />
            )}
            {activeTab === 'chat' && (
              <Chat 
                messages={messages} 
                socket={socket} 
                currentUser={currentUser}
              />
            )}
            {activeTab === 'people' && (
              <UserList users={users} currentUser={currentUser} socket={socket} />
            )}
          </main>
        </div>

        <Notifications notifications={notifications} />
      </div>
    </div>
  );
}

export default App;
