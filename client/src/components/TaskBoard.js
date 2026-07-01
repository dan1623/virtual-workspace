import React, { useState } from 'react';
import './TaskBoard.css';

const PRIORITIES = ['low', 'medium', 'high'];

function TaskBoard({ tasks, socket, currentUser }) {
  const [newTask, setNewTask] = useState('');
  const [priority, setPriority] = useState('medium');

  const handleAddTask = () => {
    if (newTask.trim()) {
      socket.emit('add_task', {
        title: newTask,
        priority,
        completed: false,
        description: ''
      });
      setNewTask('');
      setPriority('medium');
    }
  };

  const toggleTask = (task) => {
    socket.emit('update_task', {
      ...task,
      completed: !task.completed
    });
  };

  const deleteTask = (taskId) => {
    socket.emit('delete_task', taskId);
  };

  const todoTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);

  const getPriorityColor = (priority) => {
    const colors = {
      'low': '#90EE90',
      'medium': '#FFD700',
      'high': '#FF6B6B'
    };
    return colors[priority] || '#FFD700';
  };

  return (
    <div className="task-board">
      <div className="task-header">
        <h2>✅ Task Board</h2>
        <p>Keep track of everything!</p>
      </div>

      <div className="task-input-section">
        <div className="input-group">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
            placeholder="What do you want to accomplish? ✨"
            className="task-input"
          />
          <select 
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="priority-select"
          >
            <option value="low">🟢 Low</option>
            <option value="medium">🟡 Medium</option>
            <option value="high">🔴 High</option>
          </select>
          <button 
            onClick={handleAddTask}
            className="add-task-btn"
            disabled={!newTask.trim()}
          >
            ➕ Add
          </button>
        </div>
      </div>

      <div className="tasks-columns">
        <div className="task-column">
          <div className="column-header">
            <span>📋 To Do</span>
            <span className="count">{todoTasks.length}</span>
          </div>
          <div className="task-list">
            {todoTasks.length === 0 ? (
              <div className="empty-column">No tasks yet! 🎉</div>
            ) : (
              todoTasks.map(task => (
                <div key={task.id} className="task-card">
                  <div className="task-priority" style={{ backgroundColor: getPriorityColor(task.priority) }} />
                  <div className="task-content">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task)}
                      className="task-checkbox"
                    />
                    <span className="task-title">{task.title}</span>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="task-column">
          <div className="column-header">
            <span>🎉 Completed</span>
            <span className="count">{completedTasks.length}</span>
          </div>
          <div className="task-list">
            {completedTasks.length === 0 ? (
              <div className="empty-column">No completed tasks yet. Keep pushing! 💪</div>
            ) : (
              completedTasks.map(task => (
                <div key={task.id} className="task-card completed">
                  <div className="task-priority" style={{ backgroundColor: getPriorityColor(task.priority) }} />
                  <div className="task-content">
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task)}
                      className="task-checkbox"
                    />
                    <span className="task-title">{task.title}</span>
                  </div>
                  <button 
                    className="delete-btn"
                    onClick={() => deleteTask(task.id)}
                  >
                    ✕
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      <div className="task-stats">
        <div className="stat">
          <span className="stat-emoji">📊</span>
          <span>Total: {tasks.length}</span>
        </div>
        <div className="stat">
          <span className="stat-emoji">✅</span>
          <span>Done: {completedTasks.length}</span>
        </div>
        <div className="stat">
          <span className="stat-emoji">🔥</span>
          <span>Completion: {tasks.length > 0 ? Math.round((completedTasks.length / tasks.length) * 100) : 0}%</span>
        </div>
      </div>
    </div>
  );
}

export default TaskBoard;
