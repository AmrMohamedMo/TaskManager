# 02 - Requirements Specification

Priority uses MoSCoW: **M** = Must, **S** = Should, **C** = Could.

## 1. Functional Requirements

### 1.1 Authentication and Account

| ID   | Requirement                                                                             | Priority |
| ---- | --------------------------------------------------------------------------------------- | -------- |
| FR-1 | The system shall allow a visitor to register with name, email and password.             | M        |
| FR-2 | The system shall reject registration if the email is already used.                      | M        |
| FR-3 | The system shall allow a registered user to log in with email and password.             | M        |
| FR-4 | The system shall keep the user logged in via a secure session (JWT in httpOnly cookie). | M        |
| FR-5 | The system shall allow a user to log out.                                               | M        |
| FR-6 | The system shall allow a user to view and update their profile (name).                  | S        |
| FR-7 | The system shall allow a user to change their password.                                 | S        |
| FR-8 | The system shall allow a user to delete their account and all their data.               | C        |

### 1.2 Task Management

| ID    | Requirement                                                                                                               | Priority |
| ----- | ------------------------------------------------------------------------------------------------------------------------- | -------- |
| FR-9  | The system shall allow a user to create a task with: title (required), description, status, priority, due date, category. | M        |
| FR-10 | The system shall allow a user to view a list of their own tasks only.                                                     | M        |
| FR-11 | The system shall allow a user to view a single task's details.                                                            | M        |
| FR-12 | The system shall allow a user to edit any field of their task.                                                            | M        |
| FR-13 | The system shall allow a user to delete their task.                                                                       | M        |
| FR-14 | The system shall allow a user to change a task status: `todo`, `in_progress`, `done`.                                     | M        |
| FR-15 | The system shall support task priority: `low`, `medium`, `high`.                                                          | M        |
| FR-16 | The system shall visually flag overdue tasks (due date passed and status not `done`).                                     | S        |

### 1.3 Categories

| ID    | Requirement                                                                 | Priority |
| ----- | --------------------------------------------------------------------------- | -------- |
| FR-17 | The system shall allow a user to create, rename and delete categories.      | S        |
| FR-18 | The system shall allow a task to belong to at most one category.            | S        |
| FR-19 | Deleting a category shall not delete its tasks (they become uncategorized). | S        |

### 1.4 Search, Filter and Sort

| ID    | Requirement                                                             | Priority |
| ----- | ----------------------------------------------------------------------- | -------- |
| FR-20 | The system shall allow searching tasks by title and description text.   | M        |
| FR-21 | The system shall allow filtering by status, priority and category.      | M        |
| FR-22 | The system shall allow sorting by due date, priority and creation date. | M        |
| FR-23 | The task list shall be paginated.                                       | M        |

### 1.5 Dashboard

| ID    | Requirement                                                                      | Priority |
| ----- | -------------------------------------------------------------------------------- | -------- |
| FR-24 | The system shall show summary counts (total, to do, in progress, done, overdue). | C        |

## 2. Non-Functional Requirements

### 2.1 Security

| ID    | Requirement                                                                                                                  |
| ----- | ---------------------------------------------------------------------------------------------------------------------------- |
| NFR-1 | Passwords shall be hashed with bcrypt (cost factor 10 or higher); never stored or logged in plain text.                      |
| NFR-2 | Auth tokens shall be stored in httpOnly, secure, sameSite cookies.                                                           |
| NFR-3 | A user shall never be able to read or modify another user's data (authorization checks on every task and category endpoint). |
| NFR-4 | All inputs shall be validated server-side.                                                                                   |
| NFR-5 | The API shall apply rate limiting, especially on login and register endpoints.                                               |
| NFR-6 | The API shall use secure HTTP headers (Helmet) and a restrictive CORS policy.                                                |
| NFR-7 | Secrets shall live only in environment variables and never be committed to the repository.                                   |

### 2.2 Performance

| ID    | Requirement                                                                            |
| ----- | -------------------------------------------------------------------------------------- |
| NFR-8 | Typical API responses shall return in under 500 ms (excluding free-tier cold starts).  |
| NFR-9 | List endpoints shall use pagination and database indexes on frequently queried fields. |

### 2.3 Usability and Accessibility

| ID     | Requirement                                                    |
| ------ | -------------------------------------------------------------- |
| NFR-10 | The UI shall be responsive (mobile, tablet, desktop).          |
| NFR-11 | The UI shall show clear loading, empty and error states.       |
| NFR-12 | Forms shall give clear inline validation messages.             |
| NFR-13 | Core flows shall be keyboard accessible and use semantic HTML. |

### 2.4 Maintainability and Quality

| ID     | Requirement                                                                |
| ------ | -------------------------------------------------------------------------- |
| NFR-14 | Code shall follow a consistent style enforced by ESLint and Prettier.      |
| NFR-15 | Backend core logic (auth and tasks) shall have at least 70% test coverage. |
| NFR-16 | Every pull request shall pass CI (lint and tests) before merging.          |
| NFR-17 | The API shall be documented with OpenAPI (Swagger).                        |
| NFR-18 | Commits shall follow the Conventional Commits format.                      |

### 2.5 Deployment and Operations

| ID     | Requirement                                                              |
| ------ | ------------------------------------------------------------------------ |
| NFR-19 | The full stack shall run locally with one command (`docker-compose up`). |
| NFR-20 | Production deploys shall be automated from the `main` branch.            |
| NFR-21 | Errors in production shall be captured by a monitoring tool (Sentry).    |
| NFR-22 | The backend shall expose a `/health` endpoint.                           |

## 3. Business Rules

- BR-1: Email addresses are unique and case-insensitive.
- BR-2: A task title is 1 to 120 characters; description up to 2000 characters.
- BR-3: Password minimum length is 8 characters.
- BR-4: Default status for a new task is `todo`; default priority is `medium`.
- BR-5: A category name is unique per user.
