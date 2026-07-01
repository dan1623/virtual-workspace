import React from 'react';
import './Notifications.css';

function Notifications({ notifications }) {
  return (
    <div className="notifications-container">
      {notifications.map(notif => (
        <div key={notif.id} className={`notification ${notif.type}`}>
          <span className="notif-text">{notif.message}</span>
        </div>
      ))}
    </div>
  );
}

export default Notifications;
