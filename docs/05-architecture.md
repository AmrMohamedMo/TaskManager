# 05 - System Architecture

## 1. Architecture Style

TaskManager is a classic **three-tier web application**:

- **Presentation tier:** React single-page application (SPA).
- **Application tier:** Node.js + Express REST API (stateless).
- **Data tier:** MongoDB.

The API is **stateless**: no server-side session storage. Identity is carried by a signed JWT in an httpOnly cookie.

## 2. System Overview

```mermaid
flowchart LR
    U[User Browser] -->|HTTPS| FE[React SPA<br/>Vercel]
    FE -->|"/api/* (proxied)"| API[Express REST API<br/>Render]
    API --> DB[(MongoDB Atlas)]
    API -.errors.-> S[Sentry]
    FE -.errors.-> S
```

## 3. Backend Layered Structure

Requests flow through clear layers. Each layer has one responsibility.

```mermaid
flowchart TD
    R[Request] --> MW[Middleware<br/>helmet, cors, rate-limit, cookie-parser]
    MW --> RT[Routes]
    RT --> AUTH[Auth middleware<br/>verify JWT]
    AUTH --> VAL[Validation middleware<br/>Zod schemas]
    VAL --> CT[Controller<br/>HTTP in/out only]
    CT --> SV[Service<br/>business logic]
    SV --> MD[Model<br/>Mongoose]
    MD --> DB[(MongoDB)]
    CT --> EH[Central error handler]
    SV --> EH
```

| Layer         | Responsibility                                    | Must NOT                        |
| ------------- | ------------------------------------------------- | ------------------------------- |
| Routes        | Map URL + method to controller, attach middleware | Contain logic                   |
| Validation    | Reject malformed input early                      | Touch the database              |
| Controller    | Read request, call service, send response         | Contain business rules          |
| Service       | Business rules, ownership checks, orchestration   | Know about `req`/`res`          |
| Model         | Schema, indexes, data access                      | Contain business rules          |
| Error handler | Convert errors to the standard error format       | Leak stack traces in production |

## 4. Key Sequence: Login and Authenticated Request

```mermaid
sequenceDiagram
    participant B as Browser
    participant A as API
    participant D as MongoDB

    B->>A: POST /api/v1/auth/login {email, password}
    A->>D: find user by email
    D-->>A: user (with password hash)
    A->>A: bcrypt.compare(password, hash)
    A-->>B: 200 + Set-Cookie: token (httpOnly, secure, sameSite)

    B->>A: GET /api/v1/tasks (cookie sent automatically)
    A->>A: verify JWT, load userId
    A->>D: find tasks where user = userId
    D-->>A: tasks
    A-->>B: 200 {data, meta}
```

## 5. Frontend Structure

| Concern                  | Choice                             | Reason                                                    |
| ------------------------ | ---------------------------------- | --------------------------------------------------------- |
| Build tool               | Vite                               | Fast dev server, industry standard for SPAs               |
| Routing                  | React Router                       | De facto standard                                         |
| Server state (API data)  | TanStack Query                     | Caching, loading and error states, refetching             |
| Client state (auth user) | React Context                      | Small global state only                                   |
| Forms                    | React Hook Form + Zod              | Less boilerplate; shares validation approach with backend |
| HTTP                     | Axios (with a configured instance) | Interceptors for 401 handling                             |
| Styling                  | Tailwind CSS                       | Fast, consistent, widely used                             |

## 6. Planned Repository Structure

```
taskmanager/
├── docs/
├── client/
│   ├── src/
│   │   ├── api/            # axios instance + API functions per resource
│   │   ├── components/     # reusable UI (Button, Modal, TaskCard...)
│   │   ├── features/       # auth/, tasks/, categories/ (feature-based)
│   │   ├── hooks/          # custom hooks (useTasks, useAuth)
│   │   ├── pages/          # route-level components
│   │   ├── routes/         # router + ProtectedRoute
│   │   ├── utils/
│   │   └── main.jsx
│   └── package.json
├── server/
│   ├── src/
│   │   ├── config/         # env validation, db connection
│   │   ├── controllers/
│   │   ├── middleware/     # auth, validate, errorHandler, rateLimiter
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── validators/     # Zod schemas
│   │   ├── utils/          # AppError, asyncHandler
│   │   ├── app.js          # express app (exported for tests)
│   │   └── server.js       # starts listening
│   ├── tests/
│   │   ├── unit/
│   │   └── integration/
│   └── package.json
├── docker-compose.yml
├── .github/workflows/ci.yml
├── .env.example
└── README.md
```

`app.js` and `server.js` are separate so Supertest can import the app without opening a port.

## 7. Cross-Cutting Concerns

| Concern        | Approach                                                                              |
| -------------- | ------------------------------------------------------------------------------------- |
| Configuration  | Environment variables, validated at startup; `.env.example` committed, `.env` ignored |
| Error handling | Custom `AppError` class + central error middleware; consistent error JSON             |
| Logging        | `pino` (JSON logs) with request logging via `pino-http`                               |
| Security       | Helmet, CORS allow-list, rate limiting, bcrypt, input validation, httpOnly cookies    |
| API versioning | URL prefix `/api/v1`                                                                  |
| Health         | `GET /health` for uptime checks and deployment probes                                 |

## 8. Environments

| Environment    | Frontend        | Backend           | Database                  |
| -------------- | --------------- | ----------------- | ------------------------- |
| Local (Docker) | Vite dev server | Express (nodemon) | MongoDB container         |
| Test (CI)      | n/a             | Supertest         | `mongodb-memory-server`   |
| Production     | Vercel          | Render            | MongoDB Atlas (free tier) |

## 9. Architecture Decision Records (ADRs)

ADRs document _why_ a decision was made. Companies keep them so future developers understand the history.

### ADR-1: JWT in httpOnly cookie instead of localStorage

- **Context:** Tokens in localStorage can be stolen by any XSS vulnerability.
- **Decision:** Store the JWT in an httpOnly, secure cookie.
- **Consequences:** JavaScript cannot read the token (safer). We need CSRF protection via `sameSite` and CORS configuration.

### ADR-2: Same-origin API access through a Vercel proxy

- **Context:** Frontend (Vercel) and backend (Render) are on different domains. Cross-site cookies (`sameSite=none`) are increasingly blocked by browsers, especially Safari.
- **Decision:** Configure Vercel rewrites so the browser calls `/api/*` on the frontend's own domain, which Vercel forwards to Render. Cookies become first-party.
- **Consequences:** `sameSite=lax` works; slightly more deployment config; one extra network hop.

### ADR-3: Layered backend (route, controller, service, model)

- **Decision:** Keep business logic in services, separate from HTTP.
- **Consequences:** Services are unit-testable without HTTP; a bit more files for a small app.

### ADR-4: Regex search instead of MongoDB `$text`

- **Context:** `$text` matches whole words only; users expect partial matches ("gro" finds "groceries").
- **Decision:** Use an escaped, case-insensitive regex on `title` and `description`, always scoped by `user` (indexed), so the scanned set is small.
- **Consequences:** Fine for personal-scale data. If data grows, migrate to Atlas Search.

### ADR-5: Offset pagination (`page` + `limit`)

- **Decision:** Use page/limit with a total count.
- **Consequences:** Simple UI with page numbers. Cursor pagination would scale better but is unnecessary for personal task lists.

### ADR-6: Zod for validation on both client and server

- **Decision:** One validation library across the stack.
- **Consequences:** Consistent rules and error messages; schemas could be shared later.
