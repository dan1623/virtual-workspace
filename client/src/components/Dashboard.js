import React from 'react';
import './Dashboard.css';

function Dashboard({ currentUser, tasks, users }) {
  const completedTasks = tasks.filter(t => t.completed).length;
  const todoTasks = tasks.filter(t => !t.completed).length;

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return '🌅 Good Morning';
    if (hour < 18) return '☀️ Good Afternoon';
    return '🌙 Good Evening';
  };

  return (
    <div className="dashboard">
      <div className="welcome-card">
        <h2>{getGreeting()}, {currentUser.name}! {currentUser.avatar}</h2>
        <p>Ready for a productive day? Let's get things done! 💪</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-emoji">✅</div>
          <div className="stat-content">
            <div className="stat-value">{completedTasks}</div>
            <div className="stat-label">Completed Tasks</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-emoji">📋</div>
          <div className="stat-content">
            <div className="stat-value">{todoTasks}</div>
            <div className="stat-label">To Do</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-emoji">👥</div>
          <div className="stat-content">
            <div className="stat-value">{users.length}</div>
            <div className="stat-label">Online Now</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-emoji">🔥</div>
          <div className="stat-content">
            <div className="stat-value">{Math.floor(Math.random() * 10) + 5}</div>
            <div className="stat-label">Streak Days</div>
          </div>
        </div>
      </div>

      <div className="quick-section">
        <h3>💡 Quick Tips</h3>
        <div className="tips-grid">
          <div className="tip-card">
            <span>🎯</span>
            <p>Focus on your top 3 tasks today</p>
          </div>
          <div className="tip-card">
            <span>☕</span>
            <p>Take breaks every hour</p>
          </div>
          <div className="tip-card">
            <span>🎉</span>
            <p>Celebrate small wins!</p>
          </div>
          <div className="tip-card">
            <span>🤝</span>
            <p>Collaborate with your team</p>
          </div>
        </div>
      </div>

      <div className="recent-activity">
        <h3>🚀 Recent Activity</h3>
        {tasks.length === 0 ? (
          <p className="empty-message">No tasks yet. Create one to get started! ✨</p>
        ) : (
          <div className="activity-list">
            {tasks.slice(-3).reverse().map(task => (
              <div key={task.id} className="activity-item">
                <span className={`activity-status ${task.completed ? 'done' : 'pending'}`}>
                  {task.completed ? '✓' : '○'}
                </span>
                <div className="activity-content">
                  <p className="activity-title">{task.title}</p>
                  <p className="activity-priority">Priority: {task.priority}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
