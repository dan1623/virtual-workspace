import React, { useState, useEffect, useRef } from 'react';
import './Chat.css';

function Chat({ messages, socket, currentUser }) {
  const [inputValue, setInputValue] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💬');
  const messagesEndRef = useRef(null);

  const emojis = ['💬', '😊', '🎉', '👍', '❤️', '🔥', '💡', '🚀'];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim()) {
      socket.emit('send_message', {
        text: inputValue,
        userName: currentUser.name,
        avatar: currentUser.avatar,
        emoji: selectedEmoji
      });
      setInputValue('');
    }
  };

  return (
    <div className="chat">
      <div className="chat-header">
        <h2>💬 Team Chat</h2>
        <p>Say hello to your workspace friends!</p>
      </div>

      <div className="messages-container">
        {messages.length === 0 ? (
          <div className="empty-chat">
            <span className="emoji-large">💭</span>
            <p>No messages yet. Be the first to say hello! 👋</p>
          </div>
        ) : (
          messages.map(message => (
            <div 
              key={message.id}
              className={`message ${message.userId === socket.id ? 'own' : 'other'}`}
            >
              <div className="message-avatar">{message.avatar}</div>
              <div className="message-content">
                <div className="message-header">
                  <span className="message-name">{message.userName}</span>
                  <span className="message-time">
                    {new Date(message.timestamp).toLocaleTimeString([], { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
                <div className="message-bubble">
                  <span className="message-emoji">{message.emoji}</span>
                  <span>{message.text}</span>
                </div>
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      <div className="chat-input-area">
        <div className="emoji-selector">
          {emojis.map(emoji => (
            <button
              key={emoji}
              className={`emoji-btn ${selectedEmoji === emoji ? 'active' : ''}`}
              onClick={() => setSelectedEmoji(emoji)}
            >
              {emoji}
            </button>
          ))}
        </div>

        <div className="input-wrapper">
          <textarea
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSendMessage();
              }
            }}
            placeholder="Type your message... (Shift+Enter for new line)"
            rows="2"
          />
          <button 
            className="send-btn"
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
          >
            ✈️ Send
          </button>
        </div>
      </div>
    </div>
  );
}

export default Chat;
