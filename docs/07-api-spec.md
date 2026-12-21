# 07 - API Specification

Base URL: `/api/v1`
Format: JSON. Authentication: JWT in an httpOnly cookie named `token` (set by login/register).
The machine-readable version of this spec is `openapi.yaml`.

## 1. Conventions

### 1.1 Success response

```json
{ "data": {}, "meta": {} }
```

`meta` appears only on paginated lists.

### 1.2 Error response

```json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input",
    "details": [{ "field": "email", "message": "Invalid email" }]
  }
}
```

### 1.3 Error codes

| HTTP | `code`             | When                                                   |
| ---- | ------------------ | ------------------------------------------------------ |
| 400  | `VALIDATION_ERROR` | Body, query or params failed validation                |
| 401  | `UNAUTHORIZED`     | Missing, invalid or expired token; wrong credentials   |
| 404  | `NOT_FOUND`        | Resource does not exist **or belongs to another user** |
| 409  | `CONFLICT`         | Duplicate email or category name                       |
| 429  | `RATE_LIMITED`     | Too many requests                                      |
| 500  | `INTERNAL_ERROR`   | Unexpected failure (details hidden in production)      |

### 1.4 Rate limits

| Scope                                     | Limit                      |
| ----------------------------------------- | -------------------------- |
| `POST /auth/login`, `POST /auth/register` | 10 requests / 15 min / IP  |
| All other endpoints                       | 100 requests / 15 min / IP |

## 2. Endpoint Overview

| Method | Path                 | Auth | Description                                | Requirement           |
| ------ | -------------------- | ---- | ------------------------------------------ | --------------------- |
| GET    | `/health`            | No   | Health check (outside `/api/v1`)           | NFR-22                |
| POST   | `/auth/register`     | No   | Create account and log in                  | FR-1, FR-2            |
| POST   | `/auth/login`        | No   | Log in                                     | FR-3, FR-4            |
| POST   | `/auth/logout`       | Yes  | Log out (clear cookie)                     | FR-5                  |
| GET    | `/auth/me`           | Yes  | Current user                               | FR-4                  |
| PATCH  | `/users/me`          | Yes  | Update name                                | FR-6                  |
| PATCH  | `/users/me/password` | Yes  | Change password                            | FR-7                  |
| DELETE | `/users/me`          | Yes  | Delete account and data                    | FR-8                  |
| GET    | `/categories`        | Yes  | List my categories                         | FR-17                 |
| POST   | `/categories`        | Yes  | Create category                            | FR-17                 |
| PATCH  | `/categories/:id`    | Yes  | Rename category                            | FR-17                 |
| DELETE | `/categories/:id`    | Yes  | Delete category                            | FR-17, FR-19          |
| GET    | `/tasks`             | Yes  | List with search, filter, sort, pagination | FR-10, FR-20 to FR-23 |
| GET    | `/tasks/stats`       | Yes  | Summary counts                             | FR-24                 |
| POST   | `/tasks`             | Yes  | Create task                                | FR-9                  |
| GET    | `/tasks/:id`         | Yes  | Task details                               | FR-11                 |
| PATCH  | `/tasks/:id`         | Yes  | Update task (any field, including status)  | FR-12, FR-14          |
| DELETE | `/tasks/:id`         | Yes  | Delete task                                | FR-13                 |

> Route order matters: declare `GET /tasks/stats` **before** `GET /tasks/:id`.

## 3. Auth

### POST `/auth/register`

Request:

```json
{ "name": "Ahmed Ali", "email": "ahmed@example.com", "password": "Secret123" }
```

Rules: name 2 to 50 chars, valid email, password at least 8 chars.

`201 Created` (+ `Set-Cookie: token=...`):

```json
{ "data": { "user": { "id": "665f...", "name": "Ahmed Ali", "email": "ahmed@example.com" } } }
```

Errors: `400 VALIDATION_ERROR`, `409 CONFLICT` (email in use).

### POST `/auth/login`

Request: `{ "email": "...", "password": "..." }`
`200 OK` (+ cookie): same body as register.
Errors: `400 VALIDATION_ERROR`, `401 UNAUTHORIZED` (generic message: "Invalid email or password").

### POST `/auth/logout`

`204 No Content`. The cookie is cleared.

### GET `/auth/me`

`200 OK`: `{ "data": { "user": { "id", "name", "email" } } }`. Used by the frontend on app load to restore the session.

## 4. Users

### PATCH `/users/me`

Request: `{ "name": "New Name" }` then `200 OK` with the updated user.

### PATCH `/users/me/password`

Request: `{ "currentPassword": "...", "newPassword": "..." }`
`204 No Content`. Errors: `400`, `401` (current password wrong).

### DELETE `/users/me`

Request: `{ "password": "..." }` (re-authentication). `204 No Content`. Deletes the user's tasks and categories first.

## 5. Categories

### GET `/categories`

`200 OK`: `{ "data": [ { "id", "name", "taskCount" } ] }` sorted by name.

### POST `/categories`

Request: `{ "name": "Work" }` then `201 Created` with the category. Errors: `400`, `409` (name already exists).

### PATCH `/categories/:id`

Request: `{ "name": "Office" }` then `200 OK`. Errors: `400`, `404`, `409`.

### DELETE `/categories/:id`

`204 No Content`. Tasks in the category become uncategorized (`category: null`). Error: `404`.

## 6. Tasks

### Task object

```json
{
  "id": "6660...",
  "title": "Finish report",
  "description": "Q4 numbers",
  "status": "in_progress",
  "priority": "high",
  "dueDate": "2026-12-25T00:00:00.000Z",
  "completedAt": null,
  "isOverdue": false,
  "category": { "id": "665f...", "name": "Work" },
  "createdAt": "2026-12-18T10:00:00.000Z",
  "updatedAt": "2026-12-18T10:30:00.000Z"
}
```

`category` is `null` when uncategorized.

### GET `/tasks`

Query parameters (all optional):

| Param      | Type                                   | Default     | Notes                                                       |
| ---------- | -------------------------------------- | ----------- | ----------------------------------------------------------- |
| `q`        | string                                 |             | Search in title and description (case-insensitive, partial) |
| `status`   | `todo` \| `in_progress` \| `done`      |             |                                                             |
| `priority` | `low` \| `medium` \| `high`            |             |                                                             |
| `category` | category id or `none`                  |             | `none` = uncategorized                                      |
| `overdue`  | boolean                                |             | `true` = only overdue tasks                                 |
| `sortBy`   | `createdAt` \| `dueDate` \| `priority` | `createdAt` | Priority order: high, medium, low                           |
| `order`    | `asc` \| `desc`                        | `desc`      |                                                             |
| `page`     | integer >= 1                           | 1           |                                                             |
| `limit`    | integer 1 to 50                        | 10          |                                                             |

`200 OK`:

```json
{
  "data": [ { "...task" } ],
  "meta": { "page": 1, "limit": 10, "total": 37, "totalPages": 4 }
}
```

All filters combine with AND.

### GET `/tasks/stats`

`200 OK`:

```json
{ "data": { "total": 37, "todo": 12, "in_progress": 5, "done": 20, "overdue": 3 } }
```

### POST `/tasks`

Request:

```json
{
  "title": "Finish report",
  "description": "Q4 numbers",
  "priority": "high",
  "dueDate": "2026-12-25",
  "category": "665f..."
}
```

Only `title` is required. `201 Created` with the task object.
Errors: `400` (invalid fields, or category not found / not owned by the user).

### GET `/tasks/:id`

`200 OK` with the task. Error: `404`.

### PATCH `/tasks/:id`

Partial update; send only the fields to change. Setting `category` or `dueDate` to `null` clears them.
Example (change status): `{ "status": "done" }` then `200 OK` with the updated task (`completedAt` is set).
Errors: `400`, `404`.

### DELETE `/tasks/:id`

`204 No Content`. Error: `404`.

## 7. Status Code Cheat Sheet

| Operation                       | Success |
| ------------------------------- | ------- |
| Create                          | 201     |
| Read, Update                    | 200     |
| Delete, Logout, Change password | 204     |

## 8. Security Notes

- Cookie flags: `httpOnly`, `secure` (production), `sameSite=lax`, `maxAge` 7 days.
- A resource owned by someone else always returns `404`.
- Unknown fields in request bodies are stripped by validation.
- Passwords and hashes never appear in responses or logs.
