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

## Requirements to Testing

The requirements below describe the platform behavior, where it is implemented, and how it is currently verified.

### Functional Requirements

| Area | Requirement | Implementation | Test coverage |
| --- | --- | --- | --- |
| Registration and login | Allow students and instructors to register and authenticate; support administrator access. | `backend/routes/authRoutes.js`, `backend/models/User.js`, `frontend/src/pages/Login.jsx`, `frontend/src/pages/Register.jsx` | Authentication middleware test |
| Session and authorization | Issue JWTs, validate protected requests, and restrict endpoints and pages by role. | `backend/middleware/auth.js`, `frontend/src/context/AuthContext.jsx`, `frontend/src/components/ProtectedRoute.jsx` | Deleted-user token rejection |
| Course discovery | Display published courses and course details to the public. | `backend/routes/courseRoutes.js`, `frontend/src/pages/Courses.jsx`, `frontend/src/pages/CourseDetail.jsx` | Manual verification via running frontend and API |
| Course management | Let instructors create, edit, and publish courses and manage their lessons. | `frontend/src/pages/InstructorDashboard.jsx`, `frontend/src/pages/CourseForm.jsx`, `backend/routes/courseRoutes.js` | Manual verification in instructor dashboard |
| Enrollment | Let students enroll in courses and update lesson or course progress. | `backend/routes/enrollmentRoutes.js`, `backend/models/Enrollment.js`, `frontend/src/pages/StudentDashboard.jsx` | Manual verification in student dashboard |
| Comments | Let students view and add course comments and ratings. | `backend/routes/commentRoutes.js`, `backend/models/Comment.js`, `frontend/src/pages/CourseDetail.jsx` | Manual verification on course details |
| Payments | Record simulated purchases and let users view payment history. | `backend/routes/paymentRoutes.js`, `backend/models/Payment.js` | Manual verification through the payment flow |
| Administration | Let administrators view statistics, manage users, and approve or moderate courses. | `backend/routes/adminRoutes.js`, `frontend/src/pages/AdminDashboard.jsx` | Manual verification in administrator dashboard |
| User profile | Let authenticated users view and update their profile. | `backend/routes/authRoutes.js`, `frontend/src/pages/Profile.jsx` | Manual verification in profile page |

### Non-Functional Requirements

- Authentication must use signed JWTs and never rely on frontend-only authorization.
- Passwords must be stored as hashes using bcrypt.
- Protected API operations must enforce both authentication and the required role.
- API errors must use the centralized error-handling middleware.
- MongoDB connection settings and secrets must come from environment variables.
- CORS and JSON request parsing must be configured before API routes.
- Frontend routes must be protected for users whose role is not permitted.
- The application must provide a health-check endpoint for service availability checks.

### Acceptance Criteria

1. A valid JWT is accepted only while the referenced user still exists.
2. A deleted or invalid user cannot access a protected endpoint.
3. Students cannot access instructor or administrator pages and actions.
4. Instructors can manage their own courses and lessons.
5. Administrators can view platform statistics and manage users and course approval.
6. Students can browse courses, enroll, track progress, comment, and view payment history.
7. Invalid API requests return consistent JSON error responses.
8. The frontend starts successfully and communicates with the backend through `/api`.
9. The backend health-check endpoint returns `{"status":"OK","timestamp":"..."}`.
10. A frontend production build completes successfully.

### Testing Strategy

- **Unit and middleware tests:** Run Node's built-in test runner for backend tests.
- **API testing:** Exercise `/api/auth`, `/api/courses`, `/api/enrollments`, `/api/comments`, `/api/payments`, and `/api/admin` with valid and invalid credentials.
- **Role testing:** Verify student, instructor, and administrator permissions independently.
- **Frontend testing:** Verify public, role-protected, and 404 routes through the browser.
- **Integration testing:** Start MongoDB and both applications, then verify complete flows end to end.
- **Build testing:** Run the frontend production build before release.

### Test Execution

Run the backend tests:

```bash
cd backend
npm test
```

Build the frontend:

```bash
cd frontend
npm run build
```

Check backend availability:

```bash
curl http://localhost:5000/api/health
```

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
