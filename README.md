# OICT-OEMSP

OICT-OEMSP (Online Education Management System Platform) is a full-stack course management application built with the MERN stack. It provides separate experiences for students, instructors, and administrators.

## Repository Overview

The repository contains two applications:

- `backend/`: An Express REST API backed by MongoDB through Mongoose.
- `frontend/`: A React single-page application built with Vite.

The frontend sends requests to `http://localhost:5000/api`, stores the JWT returned by the authentication endpoints, and includes it as a Bearer token. The backend verifies that token and checks user roles before allowing access to protected operations.

The data model is centered on courses and users. Courses contain embedded lessons and are associated with an instructor. Enrollments connect students to courses and record progress. Payments represent simulated purchases, while comments represent student ratings and reviews.

## Project Organization

### Backend

- `server.js`: Main Express entry point. Connects to MongoDB and mounts the API route groups.
- `config/db.js`: MongoDB connection setup.
- `middleware/auth.js`: JWT authentication and role-based authorization.
- `middleware/errorHandler.js`: Centralized Mongoose and HTTP error responses.
- `routes/`: REST endpoints for authentication, courses, enrollments, comments, payments, and administration.
- `models/`: Mongoose schemas for users, courses, enrollments, payments, and comments.
- `test/`: Tests run with Node's built-in test runner.

### Frontend

- `index.html`: Browser HTML shell.
- `src/main.jsx`: React application entry point.
- `src/App.jsx`: React Router route definitions and application layout.
- `src/context/AuthContext.jsx`: Current user, login, registration, logout, and profile state.
- `src/utils/api.js`: Shared Axios client, JWT request interceptor, and unauthorized-response handling.
- `src/pages/`: Route-level screens for public pages and role-specific dashboards.
- `src/components/`: Reusable navigation, layout, and feedback components.

## Main Entry Points

Start with `backend/server.js` on the API side. It configures CORS and JSON parsing, exposes `/uploads`, mounts every route group under `/api`, provides `GET /api/health`, and registers the central error handler.

Start with `frontend/index.html` and `frontend/src/main.jsx` on the UI side. `main.jsx` renders `src/App.jsx`, whose routes provide public course browsing and login flows as well as role-protected student, instructor, and administrator areas.

## Suggested Reading Path

1. Read this README for setup and the API overview.
2. Read `backend/server.js`, then `backend/middleware/auth.js`, to see how the API is assembled and protected.
3. Read `backend/routes/authRoutes.js` and `backend/models/User.js` for authentication and password handling.
4. Read `backend/models/Course.js` and `backend/routes/courseRoutes.js` for the course and lesson lifecycle.
5. Read `backend/models/Enrollment.js` and `backend/routes/enrollmentRoutes.js` for student enrollment and progress.
6. Read `frontend/src/main.jsx`, `frontend/src/App.jsx`, and `frontend/src/context/AuthContext.jsx` for the React boot process and session state.
7. Read `frontend/src/pages/Courses.jsx` and `frontend/src/pages/CourseDetail.jsx` for the main course discovery and enrollment flow.
8. Read `frontend/src/pages/InstructorDashboard.jsx`, `frontend/src/pages/CourseForm.jsx`, and `frontend/src/pages/AdminDashboard.jsx` for role-specific management.
9. Review `backend/test/auth.test.js` for the existing authentication test pattern.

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
