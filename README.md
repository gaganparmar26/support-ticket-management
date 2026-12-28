# Support Ticket Management System

A full stack MERN application for managing customer support tickets. The application provides an authenticated dashboard where the support admin can create, view, search, filter, update, and delete tickets.

**Repository:** https://github.com/gaganparmar26/support-ticket-management

## 1. Project Overview

The Support Ticket Management System is built with React, Node.js, Express, and MongoDB. The React frontend communicates with a REST API. Ticket records and user details are stored in MongoDB, and JWT authentication protects the dashboard and ticket operations.

The project was created to demonstrate React component development, REST API design, MongoDB data modelling, API integration, CRUD operations, form validation, and basic authentication.

## 2. Features

### Dashboard

- Displays total, open, in progress, and resolved ticket counts.
- Shows tickets in a table with ticket ID, customer name, subject, priority, status, creation date, and actions.
- Supports searching tickets and filtering by status.
- Provides actions to view ticket details, update ticket information or status, and delete a ticket.
- Displays loading, empty, and API error states.

### Ticket Management

- Create a ticket with customer name, customer email, subject, description, and priority.
- Supports Low, Medium, and High priorities.
- New tickets are assigned the Open status by default.
- Validates required fields and email format on the client and server.
- Updates and deletes tickets through the backend API.

### Authentication and Access Control

- Login with email and password.
- Credentials are verified by the backend.
- Passwords are stored as bcrypt hashes.
- Successful login returns a JWT.
- Dashboard routes and ticket APIs are protected.
- Ticket operations are scoped to the authenticated user.
- Logout clears the local authentication state and returns the user to the login page.
- Self-service registration is not included because it is not required by the assignment. A default test admin is created using the seed script.

## 3. Technology Stack

| Area | Technologies |
|---|---|
| Frontend | React, React Router, Vite, JavaScript, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Token (JWT), bcryptjs |
| Backend security | Helmet, CORS, environment variables |
| Testing and quality | Node.js test runner, ESLint, Vite production build, npm audit |

## 4. Project Structure

```text
support-ticket-management/
├── backend/
│   ├── scripts/
│   │   └── smoke-test.cjs
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── constants/
│   │   │   └── tickets.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── ticketController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   ├── Ticket.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   └── ticketRoutes.js
│   │   ├── seed/
│   │   │   └── createAdmin.js
│   │   ├── utils/
│   │   │   ├── auth.js
│   │   │   └── validation.js
│   │   ├── app.js
│   │   └── server.js
│   ├── .env.example
│   ├── package.json
│   └── package-lock.json
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── dashboard/
│   │   │   │   ├── DashboardSidebar.jsx
│   │   │   │   ├── DashboardTopbar.jsx
│   │   │   │   ├── TicketDetailsModal.jsx
│   │   │   │   ├── TicketFormModal.jsx
│   │   │   │   ├── TicketSummary.jsx
│   │   │   │   ├── TicketTable.jsx
│   │   │   │   └── TicketToolbar.jsx
│   │   │   ├── Icon.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── context/
│   │   │   ├── AuthContext.jsx
│   │   │   └── auth.js
│   │   ├── pages/
│   │   │   ├── Dashboard.jsx
│   │   │   └── Login.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── utils/
│   │   │   └── ticketHelpers.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── .env.example
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
├── .gitignore
└── README.md
```

### Folder responsibilities

| Location | Responsibility |
|---|---|
| `frontend/src/pages` | Main login and dashboard pages |
| `frontend/src/components/dashboard` | Reusable dashboard, ticket table, toolbar, summary, and modal components |
| `frontend/src/context` | Shared authentication state and access to the auth context |
| `frontend/src/services/api.js` | Centralized frontend API requests |
| `frontend/src/utils` | Reusable ticket formatting and helper functions |
| `backend/src/config` | MongoDB connection setup |
| `backend/src/models` | Mongoose User and Ticket schemas |
| `backend/src/routes` | Authentication and ticket API route definitions |
| `backend/src/controllers` | Request handling and application logic |
| `backend/src/middleware` | JWT verification and protected API access |
| `backend/src/seed` | Default admin account creation |
| `backend/src/utils` | Authentication and validation helpers |
| `backend/scripts` | API smoke test script |

### Project architecture

The application follows a client-server architecture. The React frontend communicates with the Express REST API over HTTP. The backend validates requests, applies authentication and ownership checks, and uses Mongoose models to read and write data in MongoDB.

```mermaid
flowchart LR
    subgraph Frontend["Frontend - React"]
        Browser["Browser"]
        HTML["index.html"]
        Main["main.jsx"]
        App["App.jsx and React Router"]
        Auth["AuthContext"]
        Login["Login page"]
        Guard["ProtectedRoute"]
        Dashboard["Dashboard page"]
        Components["Dashboard components"]
        API["API service - api.js"]

        Browser --> HTML --> Main --> App
        App --> Auth
        App --> Login
        App --> Guard --> Dashboard --> Components
        Login --> Auth
        Auth --> API
        Components --> API
    end

    subgraph Backend["Backend - Node.js and Express"]
        Server["server.js"]
        Express["Express app"]
        AuthRoutes["Auth routes"]
        AuthController["Auth controller"]
        TicketRoutes["Ticket routes"]
        Middleware["JWT auth middleware"]
        TicketController["Ticket controller"]
        AuthUtils["Password and JWT utilities"]
        UserModel["User model"]
        TicketModel["Ticket model"]

        Server --> Express
        Express --> AuthRoutes --> AuthController
        AuthController --> AuthUtils
        AuthController --> UserModel
        Express --> TicketRoutes --> Middleware --> TicketController
        Middleware --> AuthUtils
        Middleware --> UserModel
        TicketController --> TicketModel
    end

    Database[("MongoDB")]
    API -->|"HTTP requests and Bearer token"| Express
    UserModel --> Database
    TicketModel --> Database
```

### Main request flows

**Login flow**

1. The user enters an email address and password on the Login page.
2. The frontend sends the credentials to `POST /api/auth/login`.
3. The authentication controller finds the user and verifies the password hash.
4. On success, the backend returns a JWT and basic user details.
5. The frontend stores the authentication state and uses the JWT for protected API requests.

**Ticket management flow**

1. The protected Dashboard loads ticket data through the frontend API service.
2. The API service sends requests to the Express ticket routes with the JWT in the Authorization header.
3. Authentication middleware verifies the token and identifies the logged-in user.
4. The ticket controller validates the request and restricts ticket operations to that user's records.
5. The Mongoose Ticket model reads or updates the MongoDB database.
6. The API response is returned to the frontend and the dashboard updates its view.

### Architecture responsibilities

| Layer | Main responsibility |
|---|---|
| React pages and components | Render the login page, dashboard, ticket list, forms, and details |
| AuthContext and ProtectedRoute | Maintain login state and prevent unauthenticated dashboard access |
| Frontend API service | Send REST requests and attach the JWT to protected requests |
| Express routes | Map API endpoints to their controllers |
| Authentication middleware | Verify JWTs and load the authenticated user |
| Controllers | Validate input and coordinate application operations |
| Mongoose models | Define User and Ticket data structures and interact with MongoDB |
| MongoDB | Persist user and ticket records |

## 5. Requirements

Install the following before running the project:

- Node.js (use a current LTS release).
- npm (included with Node.js).
- MongoDB database, either a local MongoDB instance or MongoDB Atlas.
- Git, if you are cloning the repository.

## 6. Installation and Setup

### Step 1: Clone the repository

```bash
git clone https://github.com/gaganparmar26/support-ticket-management.git
cd support-ticket-management
```

### Step 2: Install backend dependencies

```bash
cd backend
npm install
```

### Step 3: Configure backend environment variables

Create a local `backend/.env` file by copying the example file.

macOS/Linux/Git Bash:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Open `backend/.env` and provide your own values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>/<database>
JWT_SECRET=replace_with_a_long_random_secret
FRONTEND_URL=http://localhost:5173

ADMIN_NAME=Support Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=replace_with_a_strong_password
```

Environment variable descriptions:

| Variable | Description |
|---|---|
| `PORT` | Port used by the backend server. Defaults to `5000`. |
| `MONGODB_URI` | MongoDB connection string for the application database. |
| `JWT_SECRET` | Private key used to sign and verify JWTs. Use a long, random value. |
| `FRONTEND_URL` | Allowed frontend origin for CORS. |
| `ADMIN_NAME` | Name for the default test admin. |
| `ADMIN_EMAIL` | Email address used by the default test admin. |
| `ADMIN_PASSWORD` | Password used when creating the default test admin. Use a strong password. |

Do not commit `backend/.env` or share real environment values. The `.env.example` file contains placeholders only.

### Step 4: Create the default admin user

With the backend environment configured and MongoDB reachable, run:

```bash
npm run seed
```

The seed script creates the configured admin user if that email address does not already exist. It hashes the password before saving it. Registration through the application is not required.

### Step 5: Start the backend

From the `backend` directory:

```bash
npm run dev
```

The backend runs at `http://localhost:5000` by default. Check the health endpoint:

```text
http://localhost:5000/api/health
```

Keep this terminal running.

### Step 6: Install frontend dependencies

Open a second terminal at the project root and run:

```bash
cd frontend
npm install
```

### Step 7: Configure frontend environment variables

Create `frontend/.env` from the example file.

macOS/Linux/Git Bash:

```bash
cp .env.example .env
```

Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

Set the API base URL in `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

### Step 8: Start the frontend

From the `frontend` directory:

```bash
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

Use the admin email and password configured in `backend/.env` to sign in.

## 7. Running the Application

Run the backend and frontend in separate terminals:

| Terminal | Directory | Command |
|---|---|---|
| 1 | `backend` | `npm run dev` |
| 2 | `frontend` | `npm run dev` |

For a production frontend build:

```bash
cd frontend
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 8. API Documentation

The backend exposes the following REST endpoints. The ticket endpoints require a valid JWT.

### Authentication

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| POST | `/api/auth/login` | No | Verify email and password and return a JWT. |

Example login request:

```json
{
  "email": "admin@example.com",
  "password": "your_admin_password"
}
```

A successful login response includes a token and the authenticated user's basic details. Use the returned token in the `Authorization` header for ticket requests:

```text
Authorization: Bearer <token>
```

### Ticket management

| Method | Endpoint | Authentication | Description |
|---|---|---|---|
| GET | `/api/tickets` | Required | Get tickets belonging to the authenticated user. |
| POST | `/api/tickets` | Required | Create a ticket. |
| GET | `/api/tickets/:id` | Required | Get one ticket by its ID. |
| PUT | `/api/tickets/:id` | Required | Update permitted ticket fields, including status. |
| DELETE | `/api/tickets/:id` | Required | Delete a ticket. |

### Ticket filtering

The ticket list endpoint supports the `status` query parameter:

```text
GET /api/tickets?status=Open
GET /api/tickets?status=In%20Progress
GET /api/tickets?status=Resolved
```

Omit the parameter or use `status=All` to get all tickets for the authenticated user.

### Create ticket request body

```json
{
  "customerName": "Alex Morgan",
  "customerEmail": "alex@example.com",
  "subject": "Unable to access my account",
  "description": "I cannot sign in to my account.",
  "priority": "High"
}
```

The API validates required fields, email format, and supported priority values. The new ticket status defaults to `Open`.

### Update ticket request body

The update endpoint accepts permitted fields. For example, to change a ticket status:

```json
{
  "status": "In Progress"
}
```

Supported statuses are `Open`, `In Progress`, and `Resolved`. Supported priorities are `Low`, `Medium`, and `High`.

## 9. MongoDB Data Models

### Ticket model

The Ticket model stores at least the following fields:

| Field | Type | Description |
|---|---|---|
| `customerName` | String | Customer name; required. |
| `customerEmail` | String | Customer email; required and validated. |
| `subject` | String | Ticket subject; required. |
| `description` | String | Ticket description; required. |
| `priority` | String | `Low`, `Medium`, or `High`; defaults to `Medium`. |
| `status` | String | `Open`, `In Progress`, or `Resolved`; defaults to `Open`. |
| `createdBy` | ObjectId reference | User who created the ticket. |
| `createdAt` | Date | Automatically managed creation timestamp. |
| `updatedAt` | Date | Automatically managed update timestamp. |

Mongoose timestamps are enabled on the Ticket schema to maintain `createdAt` and `updatedAt`.

### User model

The User model stores the user's name, unique email address, and hashed password. The password field is excluded from normal query results. Password hashing and comparison use bcryptjs.

## 10. Validation and Error Handling

- Ticket creation requires customer name, customer email, subject, and description.
- Customer email must use a valid email format.
- Priority and status values are restricted to the supported options.
- Ticket updates accept only permitted fields.
- Invalid ticket IDs and unsupported filters are rejected by the API.
- The frontend displays loading states and API error messages.
- The backend returns appropriate error responses for invalid input, missing authentication, and missing tickets.

## 11. Authentication Flow and Data Access

1. The admin submits an email address and password on the login page.
2. The backend checks the user record and compares the submitted password with the stored bcrypt hash.
3. On successful authentication, the backend returns a JWT.
4. The frontend uses the token for protected ticket API requests.
5. Backend middleware verifies the token and identifies the logged-in user.
6. Ticket reads, updates, and deletes are restricted to tickets belonging to that user.
7. Logging out clears the frontend authentication state. The dashboard cannot be accessed again until the user signs in.

## 12. Testing and Quality Checks

### Backend API tests

Make sure `backend/.env` is configured, the default admin user exists, and the backend server is running. Then, in a separate terminal:

```bash
cd backend
npm test
```

The smoke tests cover the health endpoint, authentication requirements, login validation, ticket retrieval, ticket creation, default status, ticket details, input validation, status updates, status filtering, and deletion.

### Frontend lint and production build

```bash
cd frontend
npm run lint
npm run build
```

### Dependency security audit

Run from each application directory:

```bash
npm audit --audit-level=high
```

## 13. Environment Files and Security

- Keep `backend/.env` and `frontend/.env` local. They must not be committed to Git.
- Use `.env.example` files as configuration templates only.
- Never put real MongoDB credentials, admin passwords, or JWT secrets in source code or README files.
- Use a unique, strong `JWT_SECRET` and rotate it if it is exposed.
- Configure MongoDB network access carefully for the environment where the application is deployed.
- Use HTTPS and production-grade environment secret management when deploying publicly.

## 14. Assignment Requirement Coverage

| Machine test requirement | Implementation location |
|---|---|
| React support ticket dashboard | `frontend/src/pages/Dashboard.jsx` and `frontend/src/components/dashboard/` |
| Total, Open, In Progress, and Resolved counts | `TicketSummary.jsx` and dashboard data handling |
| Ticket ID, customer, subject, priority, status, date, and actions | `TicketTable.jsx` |
| View ticket details | `TicketDetailsModal.jsx` and ticket details API |
| Change ticket status and delete tickets | `TicketTable.jsx`, dashboard handlers, and ticket API |
| Create ticket form and required fields | `TicketFormModal.jsx` |
| Low, Medium, and High priorities; default Open status | Ticket form, validation, and `backend/src/models/Ticket.js` |
| Ticket CRUD REST APIs | `backend/src/routes/ticketRoutes.js` and `backend/src/controllers/ticketController.js` |
| MongoDB ticket schema with timestamps | `backend/src/models/Ticket.js` |
| API integration, loading, and error states | `frontend/src/services/api.js` and dashboard components |
| All, Open, In Progress, and Resolved filters | `TicketToolbar.jsx` and ticket list API |
| Login, logout, and protected dashboard | `Login.jsx`, `AuthContext.jsx`, and `ProtectedRoute.jsx` |
| Login API and JWT authentication middleware | `authRoutes.js`, `authController.js`, and `authMiddleware.js` |
| Default test user; no registration requirement | `backend/src/seed/createAdmin.js` |
| Clean frontend and backend structure | `frontend/src/` and `backend/src/` |
| `.env.example` and run instructions | `backend/.env.example`, `frontend/.env.example`, and this README |

## 15. Screenshots

Screenshots can be added under `docs/screenshots/` to show the login page, dashboard, ticket creation form, and ticket details view. Only add screenshots captured from the running application, and make sure they do not expose real customer information, passwords, tokens, or other secrets.

## 16. Repository

Source code and project updates:

https://github.com/gaganparmar26/support-ticket-management
