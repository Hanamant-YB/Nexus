<div align="center">

# Nexus AI

**AI-powered project management and real-time team collaboration.**

Plan tasks, organize projects, and keep your team in sync.

[![Live demo](https://img.shields.io/badge/Live_Demo-Online-238636?style=flat-square)](https://nexus-ai-green-rho.vercel.app/)
[![React](https://img.shields.io/badge/React-21262d?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-21262d?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-21262d?style=flat-square&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Socket.IO](https://img.shields.io/badge/Socket.IO-21262d?style=flat-square&logo=socketdotio&logoColor=white)](https://socket.io/)

[**Explore the live app**](https://nexus-ai-green-rho.vercel.app/) · [API](https://nexus-ai-api-acqw.onrender.com) · [Local setup](#getting-started)

</div>

---

## Overview

Nexus AI is a full-stack workspace that combines visual task management, AI-assisted planning, and real-time collaboration. It was built as a hands-on portfolio project to explore backend architecture, authentication, database relationships, and event-driven communication.

Create a project, invite teammates, assign tasks, and track progress on a shared Kanban board.

> The application is deployed. The first request may take longer after a period of backend inactivity.

## Highlights

| Feature | What it does |
| :--- | :--- |
| **Project workspaces** | Create and manage projects, members, and responsibilities. |
| **Kanban board** | Drag tasks between To do, In progress, Review, and Done. |
| **AI task planning** | Generate subtasks, difficulty ratings, tags, and effort estimates with Gemini. |
| **Live collaboration** | Broadcast task creation, updates, and deletion to project rooms using Socket.IO. |
| **My Tasks** | Browse assigned work across projects and filter by status, priority, and project. |
| **Access control** | Authenticate users with JWT and enforce project-level membership and roles on protected operations. |

## Product preview

### Project workspace

![Kanban board](screenshots/Kanban-Board.png)

### Project dashboard

![Dashboard](screenshots/Dashboard.png)

### AI-powered task planning

![AI task planning](screenshots/Ai-Task-Creation.png)

### Team collaboration

![Team management](screenshots/Team-Management.png)

## Architecture

```mermaid
flowchart TD
    V["Vercel · Frontend hosting"] -->|"Serves React app"| C["React · Browser"]
    C <-->|REST API| E["Express API · Render"]
    C <-->|Socket.IO events| S["Socket.IO · Render"]
    E --> M["Middleware"]
    M --> R["Controllers"]
    R --> B["Services"]
    B <--> D[("MongoDB Atlas")]
    B <--> AI["Google Gemini"]
    B --> S
```

- **REST APIs** handle project and task operations, authentication, and persistence.
- **Socket.IO** distributes task changes to connected, authorized project members.
- **Gemini** analyzes new tasks and returns structured planning suggestions.

## Technology stack

| Layer | Technologies |
| :--- | :--- |
| Frontend | React, Vite, Tailwind CSS, Zustand, Axios, dnd-kit, Framer Motion |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Real-time | Socket.IO |
| AI | Google Gemini API |
| API protection | Helmet, CORS, express-rate-limit |
| Deployment | Vercel, Render, MongoDB Atlas |

## Technical highlights

- Modular backend separating routes, middleware, controllers, services, and models.
- Password hashing, protected REST routes, project membership checks, and authenticated Socket.IO connections.
- AI-assisted creation of new tasks with stored metadata and suggested subtasks.
- Shared real-time task state across connected project members.

AI-generated estimates are suggestions, not guaranteed completion times. This is a portfolio application, not a fully audited production system; please use non-sensitive demo data.

## Getting started

<details>
<summary><strong>Local installation and environment variables</strong></summary>

### Prerequisites

- Node.js 24 (the deployed backend uses Node.js 24) and npm
- Local MongoDB or your own MongoDB Atlas connection
- A Gemini API key

### 1. Clone and install

```bash
git clone https://github.com/Hanamant-YB/Nexus.git
cd Nexus
cd server
npm ci
cd ../client
npm ci
```

### 2. Configure environment variables

Create `server/.env`:

```dotenv
PORT=3000
MONGO_URL=mongodb://localhost:27017/nexus-ai
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_ORIGIN=http://localhost:5173
GEMINI_API_KEY=your_gemini_api_key
```

Create `client/.env`:

```dotenv
VITE_API_URL=http://localhost:3000/api
VITE_SOCKET_URL=http://localhost:3000
```

Use your own credentials and never commit real secrets or `.env` files.

### 3. Run the application

In the backend directory:

```bash
npm start
```

In a separate terminal, from the frontend directory:

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

</details>

<details>
<summary><strong>Project structure</strong></summary>

```text
Nexus/
├── client/
│   └── src/
│       ├── api/
│       ├── assets/
│       ├── components/
│       ├── hooks/
│       ├── pages/
│       ├── store/
│       └── utils/
├── server/
│   └── src/
│       ├── config/
│       ├── controllers/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       ├── services/
│       ├── sockets/
│       └── index.js
└── README.md
```

</details>

<details>
<summary><strong>REST API reference</strong></summary>

All project and task endpoints require authentication. Project-specific permissions apply to protected operations.

| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Log in |
| GET / POST | `/api/projects` | List or create projects |
| GET / PATCH / DELETE | `/api/projects/:id` | Retrieve, edit, or delete a project |
| GET / POST | `/api/projects/:id/members` | List or add members |
| DELETE | `/api/projects/:id/members/:userId` | Remove a member |
| GET | `/api/users/search?email=...` | Search users |
| POST | `/api/tasks/:id` | Create a task |
| POST | `/api/tasks/create-intelligent/:id` | Create an AI-assisted task |
| GET | `/api/tasks?projectId=...` | List project tasks |
| GET | `/api/tasks/my-tasks` | List assigned tasks |
| GET / PATCH / DELETE | `/api/tasks/:id` | Retrieve, edit, or delete a task |

For task creation, `:id` is a project ID. For individual task retrieval, updates, and deletion, it is a task ID.

</details>

## Future improvements

- Expand automated API and integration tests.
- Complete the remaining authorization and input validation review.
- Improve AI failure handling, usage controls, and reconnection synchronization.

---

## Author

**Hanamant Y. Bhajantri**  
MCA Graduate · Backend-oriented Full-Stack Developer

[GitHub](https://github.com/Hanamant-YB) · [LinkedIn](https://www.linkedin.com/in/hanamant-y-b-215144394/)
