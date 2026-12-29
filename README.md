# OICT-OEMSP

OICT-OEMSP (Online Education Management System Platform) is a full-stack course management application built with the MERN stack. It provides separate experiences for students, instructors, and administrators.

## Features

- Student and instructor registration and login
- JWT-based authentication and role-based access control
- Course browsing, creation, editing, publishing, and approval
- Course lessons, progress tracking, and comments
- Student enrollment and payment history
- Student, instructor, and administrator dashboards
- User profiles and administrator user management

## Tech Stack

**Frontend**

- React
- Vite
- React Router
- Axios
- CSS

**Backend**

- Node.js
- Express
- MongoDB with Mongoose
- JSON Web Tokens
- bcrypt
- Multer

## Project Structure

```text
OICT-OEMSP/
├── backend/
│   ├── config/          # Database configuration
│   ├── middleware/      # Authentication and error handling
│   ├── models/          # Mongoose models
│   ├── routes/          # REST API route handlers
│   └── server.js        # Express server entry point
└── frontend/
    ├── public/          # Public static assets
    └── src/
        ├── components/  # Reusable UI components
        ├── context/     # Authentication state
        ├── pages/       # Application pages
        └── utils/       # Frontend API configuration
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB, either local or hosted (for example, MongoDB Atlas)

## Installation

Clone the repository and install dependencies for both applications:

```bash
git clone <repository-url>
cd OICT-OEMSP

cd backend
npm install

cd ../frontend
npm install
```

## Environment Configuration

Create `backend/.env` with the following variables:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/oict-oemsp
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRE=30d
```

`JWT_EXPIRE` is optional and is used by the backend when generating login tokens. Keep `JWT_SECRET` private and use a strong value in production.

The frontend currently uses `http://localhost:5000/api` as its API base URL. That setting is defined in `frontend/src/utils/api.js`.

## Running the Application

Start the backend:

```bash
cd backend
npm run dev
```

The API will be available at `http://localhost:5000`.

In a separate terminal, start the frontend:

```bash
cd frontend
npm run dev
```

Vite will print the local frontend URL, typically `http://localhost:5173`.

## Production Build

Build the frontend with:

```bash
cd frontend
npm run build
```

Run the backend tests with:

```bash
cd backend
npm test
```

Start the backend in production mode with:

```bash
cd backend
NODE_ENV=production npm start
```

## API Overview

| Area | Base path | Main operations |
| --- | --- | --- |
| Authentication | `/api/auth` | Register, login, current user, profile |
| Courses | `/api/courses` | Browse, create, update, delete, and manage lessons |
| Enrollments | `/api/enrollments` | Enroll, view courses, and update progress |
| Comments | `/api/comments` | Add, read, and delete course comments |
| Payments | `/api/payments` | Simulated payments and payment history |
| Administration | `/api/admin` | Statistics, users, course approval, and course management |

The health-check endpoint is available at `GET /api/health`.

## User Roles

- **Student:** Browse courses, enroll, track progress, and comment.
- **Instructor:** Create and manage courses and lessons.
- **Administrator:** Manage users and approve or moderate courses.
