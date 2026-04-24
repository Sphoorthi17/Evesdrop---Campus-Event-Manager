# 🎓 Evesdrop — Campus Event Manager

A full-stack web application for discovering, managing, and registering for campus events. Built with the MERN stack and designed for the modern university experience.

---

## ✨ Features

- **User Authentication** — Secure sign-up and login with JWT-based session management
- **Event Discovery** — Browse and search all campus events in one place
- **Event Registration** — Register for events with real-time seat tracking
- **Payment Integration** — Seamless in-app payment flow for paid events
- **Event Management** — Organizers can create, edit, and delete events
- **Responsive UI** — Clean, mobile-friendly interface built with Tailwind CSS

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React, Tailwind CSS |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB Atlas |
| **Authentication** | JWT (JSON Web Tokens) |
| **Package Manager** | npm |

---

## 📁 Project Structure

```
Evesdrop-Campus-Event-Manager/
├── client/          # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   └── ...
│   └── package.json
├── server/          # Node.js + Express backend
│   ├── routes/
│   ├── models/
│   ├── controllers/
│   └── package.json
└── .gitignore
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm
- A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) account and cluster

### 1. Clone the repository

```bash
git clone https://github.com/Sphoorthi17/Evesdrop-Campus-Event-Manager.git
cd Evesdrop-Campus-Event-Manager
```

### 2. Set up the server

```bash
cd server
npm install
```

Create a `.env` file in the `server/` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key
```

Start the backend:

```bash
npm start
```

### 3. Set up the client

```bash
cd ../client
npm install
```

Create a `.env` file in the `client/` directory:

```env
REACT_APP_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm start
```

The app will be available at `http://localhost:3000`.

---

## 🔑 Environment Variables

| Variable | Location | Description |
|---|---|---|
| `PORT` | server | Port for the Express server |
| `MONGO_URI` | server | MongoDB Atlas connection string |
| `JWT_SECRET` | server | Secret key for signing JWTs |
| `REACT_APP_API_URL` | client | Base URL of the backend API |

---

## 👩‍💻 Author

**Sphoorthi Pulipati**  
[github.com/Sphoorthi17](https://github.com/Sphoorthi17)
