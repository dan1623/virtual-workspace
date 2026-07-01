import React, { useState } from 'react';
import './UserList.css';

function UserList({ users, currentUser, socket }) {
  const [selectedStatus, setSelectedStatus] = useState('online');

  const handleStatusUpdate = (status) => {
    setSelectedStatus(status);
    socket.emit('update_status', status);
  };

  const getStatusEmoji = (status) => {
    const statuses = {
      'online': '🟢',
      'busy': '🔴',
      'away': '🟡',
      'offline': '⚪'
    };
    return statuses[status] || '⚪';
  };

  const onlineCount = users.length;
  const builtInUsers = [
    { name: 'Design Team', avatar: '🎨', status: 'online' },
    { name: 'Dev Team', avatar: '💻', status: 'online' },
    { name: 'Project Manager', avatar: '📋', status: 'away' }
  ];

  return (
    <div className="user-list">
      <div className="user-header">
        <h2>👥 Team Members</h2>
        <p>Connect with your team</p>
      </div>

      <div className="status-section">
        <h3>Your Status</h3>
        <div className="status-buttons">
          {['online', 'busy', 'away', 'offline'].map(status => (
            <button
              key={status}
              className={`status-btn ${selectedStatus === status ? 'active' : ''}`}
              onClick={() => handleStatusUpdate(status)}
            >
              <span>{getStatusEmoji(status)}</span>
              <span className="status-text">{status.charAt(0).toUpperCase() + status.slice(1)}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="users-section">
        <div className="users-header">
          <span>Online Now</span>
          <span className="badge">{onlineCount}</span>
        </div>

        <div className="users-grid">
          {users.length === 0 ? (
            <div className="no-users">You're the first one here! 🎉</div>
          ) : (
            users.map((user) => (
              <div key={user.id} className="user-card">
                <div className="user-avatar-large">{user.avatar}</div>
                <div className="user-info">
                  <p className="user-name">{user.name}</p>
                  <p className="user-status">
                    <span>{getStatusEmoji(user.status || 'online')}</span>
                    {user.status || 'online'}
                  </p>
                </div>
                <button className="message-btn" onClick={() => {
                  // In a full app, this would open a DM
                  alert(`Message feature coming soon! 💌`);
                }}>
                  💬
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      <div className="suggestions">
        <h3>💡 Available Resources</h3>
        <div className="resources-grid">
          {builtInUsers.map((resource, idx) => (
            <div key={idx} className="resource-card">
              <span className="resource-emoji">{resource.avatar}</span>
              <p className="resource-name">{resource.name}</p>
              <button className="join-btn">
                {resource.status === 'online' ? '✓ Join' : '→ Message'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="workspace-stats">
        <h3>📊 Workspace Stats</h3>
        <div className="stats">
          <div className="stat-item">
            <span>👥 Total Members</span>
            <span className="stat-value">{users.length + 3}</span>
          </div>
          <div className="stat-item">
            <span>🟢 Online</span>
            <span className="stat-value">{users.length}</span>
          </div>
          <div className="stat-item">
            <span>⏰ Peak Hours</span>
            <span className="stat-value">9AM - 5PM</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default UserList;
