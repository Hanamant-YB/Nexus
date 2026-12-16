# Nexus AI

### AI-Powered Collaborative Project Management System

![React](https://img.shields.io/badge/React-Frontend-61DAFB?logo=react&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-Backend-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-REST_API-000000?logo=express)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248?logo=mongodb&logoColor=white)
![Socket.IO](https://img.shields.io/badge/Socket.IO-Realtime-010101?logo=socketdotio)
![Gemini](https://img.shields.io/badge/Gemini-AI-4285F4)

## Overview

Nexus AI is a full-stack project management application that brings team collaboration, task organization and AI-assisted planning into a single workspace. Teams can create projects, assign responsibilities, manage tasks through interactive Kanban boards and receive real-time task updates.

The project was developed as a hands-on learning and portfolio application to explore full-stack architecture, REST APIs, authentication, authorization, database relationships, AI integration and event-driven communication.

**Status:** Core features implemented; cloud deployment pending.

## Problem Statement

Managing project tasks often involves manually breaking down complex requirements, coordinating responsibilities and keeping team members informed of changes. Nexus AI explores a unified workflow that combines visual task management with AI-assisted task planning and live collaboration.

## Key Features

| Feature | Description |
| --- | --- |
| Authentication | User registration and login with JWT and bcrypt password hashing. |
| Project workspaces | Create, view, edit and delete projects. |
| Team management | Add and remove project members with owner-level controls. |
| Kanban board | Organize tasks using drag-and-drop across workflow stages. |
| Task management | Create, edit, assign and delete tasks; manage priorities and due dates. |
| My Tasks | View tasks assigned to the signed-in user. |
| AI task planning | Generate subtasks, difficulty ratings, tags and estimated effort with Gemini. |
| Real-time updates | Synchronize task changes using Socket.IO. |
| API architecture | Modular controllers, services, middleware and Mongoose models. |

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, Zustand, Axios, dnd-kit |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| Real-time communication | Socket.IO |
| AI integration | Google Gemini API |
| Security middleware | Helmet, CORS, express-rate-limit |
| Version control | Git, GitHub |

## System Architecture

```mermaid
flowchart TD
    U[User] --> C[React Client]
    C <-->|REST API / JSON| E[Express Server]
    C <-->|Socket.IO events| S[Socket.IO Server]
    E --> M[Middleware]
    M --> R[Controllers]
    R --> B[Services]
    B --> D[Mongoose Models]
    D <--> DB[(MongoDB)]
    B <--> AI[Gemini API]
    B --> S
```

The client manages the interface and authentication state. Express handles HTTP requests, middleware and business logic. Mongoose models manage database operations, while Socket.IO distributes task events to connected clients.

## AI-Assisted Task Planning

Users can provide a task title and description to generate a structured task plan. The Gemini integration produces suggested subtasks, difficulty ratings, tags and estimated completion hours. Generated task information is stored alongside the project's tasks. AI estimates are suggestions, not guaranteed completion times.

## Authentication and Authorization

- Passwords are hashed using bcrypt.
- JWTs authenticate protected API requests.
- Project membership and roles control access to project operations.
- Project owners manage membership and project deletion.
- Centralized error handling, authentication rate limiting, Helmet and CORS are implemented.

This is a portfolio application; the security review is not exhaustive. Use non-sensitive demo data.

## Project Structure

```text
nexus-ai/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── api/           # Axios configuration
│   │   ├── assets/        # Frontend assets
│   │   ├── components/    # Reusable UI components
│   │   ├── hooks/         # Project and task hooks
│   │   ├── pages/         # Application pages
│   │   ├── store/         # Authentication state
│   │   ├── utils/         # Utility functions
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
├── server/
│   ├── src/
│   │   ├── config/        # Database and Gemini configuration
│   │   ├── controllers/   # HTTP request and response handling
│   │   ├── middlewares/   # Authentication, authorization, errors
│   │   ├── models/        # User, Project and Task schemas
│   │   ├── routes/        # API endpoints
│   │   ├── services/      # Business logic and AI integration
│   │   ├── sockets/       # Real-time event handlers
│   │   └── index.js       # Server entry point
│   └── package.json
├── .gitignore
└── README.md
```

## API Overview

All project and task endpoints require authentication. Project-specific permissions apply where implemented.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Authenticate a user |
| POST | `/api/projects` | Create a project |
| GET | `/api/projects` | List accessible projects |
| GET | `/api/projects/:id` | Retrieve project details |
| PATCH | `/api/projects/:id` | Edit a project |
| DELETE | `/api/projects/:id` | Delete a project |
| GET | `/api/projects/:id/members` | List project members |
| POST | `/api/projects/:id/members` | Add a member |
| DELETE | `/api/projects/:id/members/:userId` | Remove a member |
| GET | `/api/users/search` | Search for users |
| POST | `/api/tasks/:id` | Create a task in a project |
| POST | `/api/tasks/create-intelligent/:id` | Generate an AI-assisted task in a project |
| GET | `/api/tasks` | List tasks |
| GET | `/api/tasks/my-tasks` | List assigned tasks |
| GET | `/api/tasks/:id` | Retrieve a task |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |

For task creation, `:id` represents the project ID; for individual task retrieval, updates and deletion, it represents the task ID.

## Getting Started

### Prerequisites

- Node.js and npm
- A local MongoDB instance or MongoDB Atlas connection
- A Google Gemini API key for AI features

### Clone and install

```bash
git clone https://github.com/Hanamant-YB/Nexus.git
cd Nexus
cd server
npm install
cd ../client
npm install
```

### Environment configuration

Create a `.env` file in each application directory. Keep all credentials out of version control.

Backend (`server/.env`):

```dotenv
PORT=5000
MONGO_URL=mongodb://localhost:27017/nexus-ai
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_ORIGIN=http://localhost:5173
```

Configure the Gemini API key using the environment variable referenced in `server/src/config/gemini.js`.

Frontend (`client/.env`):

```dotenv
VITE_API_URL=http://localhost:5000/api
```

Configure the Socket.IO client to connect to the backend origin (`http://localhost:5000`) using the existing client configuration.

### Run locally

Start the backend from the `server` directory:

```bash
node src/index.js
```

In a separate terminal, start the frontend from the `client` directory:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

## Future Improvements

- Complete the remaining authorization and input validation review.
- Expand automated API and integration testing.
- Improve AI failure handling and usage controls.

## Author

**Hanamant Y. Bhajantri** — MCA Graduate | Backend-oriented Full-Stack Developer

[GitHub](https://github.com/Hanamant-YB) · [LinkedIn](https://www.linkedin.com/in/hanamant-y-b-215144394/)
