<!-- This is a start of a cutesy virtual workspace app -->
# 🌸 Cute Virtual Workspace

A friendly and adorable virtual working space app where you can collaborate with your team in style! 💕

## ✨ Features

- **💬 Real-time Chat** - Connect with team members instantly with cute emoji reactions
- **✅ Task Board** - Organize your work with beautiful Kanban boards
- **👥 Team Members** - See who's online and manage your status
- **📊 Dashboard** - Track your productivity and celebrate wins
- **🎉 Notifications** - Get cute notifications when teammates join/leave

## 🚀 Quick Start

### Prerequisites
- Node.js 14+ installed
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/dan1623/virtual-workspace.git
cd virtual-workspace
```

2. **Install dependencies**
```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

3. **Start the app**
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend on `http://localhost:3000`

## 📁 Project Structure

```
virtual-workspace/
├── server/
│   └── index.js              # Express + Socket.IO server
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.js
│   │   │   ├── Chat.js
│   │   │   ├── TaskBoard.js
│   │   │   ├── UserList.js
│   │   │   └── Notifications.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── package.json
└── README.md
```

## 🎨 Tech Stack

- **Frontend**: React 18, Socket.IO Client
- **Backend**: Node.js, Express, Socket.IO
- **Styling**: CSS3 with gradients and animations
- **Real-time**: WebSockets (Socket.IO)

## 💡 How to Use

1. **Enter your name** when you first join the workspace
2. **Choose a cute avatar** (randomly assigned)
3. **Navigate using the sidebar**:
   - 📊 **Dashboard** - View your productivity stats
   - ✅ **Tasks** - Create and manage tasks
   - 💬 **Chat** - Communicate with your team
   - 👥 **People** - See online members and manage status

## 🎯 Features Explained

### Dashboard
- See your productivity at a glance
- Track completed vs pending tasks
- Get motivational tips and streak counter

### Tasks
- Create tasks with priority levels (Low/Medium/High)
- Drag between "To Do" and "Completed" columns
- See completion percentage

### Chat
- Send messages with emoji reactions
- See who's typing in real-time
- Cute message bubbles and timestamps

### People
- Set your status (Online, Busy, Away, Offline)
- See all team members
- Quick message button for direct contact

## 🚀 Future Enhancements

- [ ] Direct messaging between users
- [ ] Video/audio calls
- [ ] Screen sharing
- [ ] File uploads
- [ ] Task assignments and due dates
- [ ] Analytics and reports
- [ ] Dark mode
- [ ] Mobile app

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📝 License

MIT License - feel free to use this project!

## 💝 Made with love

Created with ❤️ to make remote work more fun and collaborative!

---

**Enjoy your cute workspace! 🌸✨**
