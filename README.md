# 🚀 Collaborative Coder

A full-stack, real-time platform built for developers to connect, share code, and collaborate simultaneously. This repository contains the decoupled architecture for both frontend and backend layers.

---

### 🏗️ System Architecture

The application is structured into isolated, event-driven layers to maintain performance and data integrity:

*   **Client Layer:** A modular React application handling UI rendering and real-time state sync.
*   **Server Layer:** An Express REST API processing authentication pipelines and HTTP traffic.
*   **Real-Time Pipeline:** Persistent WebSockets via Socket.io broadcasting active coding session frames.
*   **Data Tier:** MongoDB storing secure client configurations and document history.

┌────────────────┐      HTTP / JWT Auth      ┌────────────────┐│ Client (React) │ ────────────────────────> │ Server (Express│└────────────────┘                           └────────────────┘│                                             ││             Real-Time Streams               │   Data Sync└─────────────── [Socket.io] ─────────────────┴──────────────> [ MongoDB ]

---

### 🛠️ Technology Summary

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Frontend** | React / JavaScript | Component-driven UI & State Management |
| **Backend** | Node.js / Express | REST API Gateway & Routing Logic |
| **Real-Time** | Socket.io | Bidirectional WebSocket Communication |
| **Database** | MongoDB | Persistent NoSQL Document Management |
| **Security** | JSON Web Tokens (JWT) | Stateless User Sessions & Route Protection |

---

### ✨ Core Capabilities

*   **Live Synchronization:** Multi-client code mirroring using event-driven socket payloads.
*   **Stateful Security:** Complete user lifecycle coverage featuring secure Login, Signup, and Session Logout.
*   **Route Guards:** Protected client-side routing based on verified token signatures.

---

### 🚀 Local Development Environment Setup

Follow these linear steps to deploy the application services locally on your workspace.

#### 1. Backend Server Architecture

Navigate into the server environment, install runtime dependencies, and establish your localized credentials.

```bash
# Navigate to runtime target
cd server

# Install project node modules
npm install
```

Create a secure `.env` file within the root of the `/server` folder and declare your local parameters:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key_here
```

Initialize the background API server process:
```bash
npm start
```

#### 2. Frontend User Interface

Open an independent terminal shell instance to initialize the development user workspace.

```bash
# Navigate to web interface target
cd client

# Install system modules
npm install

# Deploy localized compiler process
npm run dev
```

---

### 📋 Project Objectives & Milestones

*   [x] Establish secure stateless token authentication (JWT).
*   [ ] Introduce password-protected session rooms.
*   [ ] Configure Jest unit testing structures for active endpoint logic.
