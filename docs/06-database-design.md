# 06 - Database Design

Database: **MongoDB** accessed through **Mongoose**.

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    USER ||--o{ TASK : owns
    USER ||--o{ CATEGORY : owns
    CATEGORY |o--o{ TASK : groups

    USER {
        ObjectId _id PK
        string name
        string email UK
        string passwordHash
        date createdAt
        date updatedAt
    }
    CATEGORY {
        ObjectId _id PK
        ObjectId user FK
        string name
        date createdAt
        date updatedAt
    }
    TASK {
        ObjectId _id PK
        ObjectId user FK
        ObjectId category FK "nullable"
        string title
        string description
        string status
        string priority
        date dueDate "nullable"
        date completedAt "nullable"
        date createdAt
        date updatedAt
    }
```

**Relationships**

- One user owns many tasks and many categories.
- A task belongs to exactly one user and to at most one category.
- Categories are **referenced** (not embedded) because they are renamed and reused across many tasks.

## 2. Collections and Fields

### 2.1 `users`

| Field                    | Type     | Rules                                                 |
| ------------------------ | -------- | ----------------------------------------------------- |
| `_id`                    | ObjectId | auto                                                  |
| `name`                   | String   | required, trimmed, 2 to 50 chars                      |
| `email`                  | String   | required, unique, lowercase, trimmed, valid format    |
| `passwordHash`           | String   | required, `select: false` (never returned by default) |
| `createdAt`, `updatedAt` | Date     | Mongoose `timestamps`                                 |

### 2.2 `categories`

| Field                    | Type                  | Rules                                                                |
| ------------------------ | --------------------- | -------------------------------------------------------------------- |
| `_id`                    | ObjectId              | auto                                                                 |
| `user`                   | ObjectId (ref `User`) | required, indexed                                                    |
| `name`                   | String                | required, trimmed, 1 to 30 chars; unique per user (case-insensitive) |
| `createdAt`, `updatedAt` | Date                  | timestamps                                                           |

### 2.3 `tasks`

| Field                    | Type                      | Rules                                                           |
| ------------------------ | ------------------------- | --------------------------------------------------------------- |
| `_id`                    | ObjectId                  | auto                                                            |
| `user`                   | ObjectId (ref `User`)     | required                                                        |
| `category`               | ObjectId (ref `Category`) | optional, default `null`                                        |
| `title`                  | String                    | required, trimmed, 1 to 120 chars                               |
| `description`            | String                    | optional, max 2000 chars, default `""`                          |
| `status`                 | String enum               | `todo` \| `in_progress` \| `done`, default `todo`               |
| `priority`               | String enum               | `low` \| `medium` \| `high`, default `medium`                   |
| `dueDate`                | Date                      | optional, default `null`                                        |
| `completedAt`            | Date                      | set automatically when status becomes `done`, cleared otherwise |
| `createdAt`, `updatedAt` | Date                      | timestamps                                                      |

**Derived value:** `isOverdue = dueDate < now AND status != 'done'`. It is computed (in the API response or a Mongoose virtual), **not stored**, so it never goes stale.

## 3. Indexes

| Collection   | Index                                                                    | Purpose                                           |
| ------------ | ------------------------------------------------------------------------ | ------------------------------------------------- |
| `users`      | `{ email: 1 }` unique                                                    | Login lookup, uniqueness (BR-1)                   |
| `categories` | `{ user: 1, name: 1 }` unique, collation `{ locale: 'en', strength: 2 }` | Case-insensitive uniqueness per user (BR-5)       |
| `tasks`      | `{ user: 1, status: 1, dueDate: 1 }`                                     | Main list: filter by status, sort by due date     |
| `tasks`      | `{ user: 1, priority: 1 }`                                               | Filter and sort by priority                       |
| `tasks`      | `{ user: 1, category: 1 }`                                               | Filter by category; bulk-unset on category delete |
| `tasks`      | `{ user: 1, createdAt: -1 }`                                             | Default sort (newest first)                       |

Every task query starts with `user`, so every index starts with `user`. This both speeds queries up and enforces data isolation (NFR-3, NFR-9).

## 4. Data Rules and Behavior

| Rule                | Implementation                                                                                                             |
| ------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Ownership           | Every query includes `{ user: req.user.id }`. A task of another user returns **404** (not 403) so existence is not leaked. |
| Category delete     | In a service: `Task.updateMany({ user, category: id }, { category: null })`, then delete the category.                     |
| Category assignment | Before saving a task, verify the category exists **and** belongs to the same user.                                         |
| `completedAt`       | Set when status changes to `done`; set to `null` when status changes away from `done`.                                     |
| Account delete      | Delete the user's tasks, categories, then the user.                                                                        |
| Password            | Hash with bcrypt before save; the hash is never returned in any response.                                                  |

## 5. Example Mongoose Schema (reference)

```js
const taskSchema = new Schema(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    category: { type: Schema.Types.ObjectId, ref: 'Category', default: null },
    title: { type: String, required: true, trim: true, minlength: 1, maxlength: 120 },
    description: { type: String, trim: true, maxlength: 2000, default: '' },
    status: { type: String, enum: ['todo', 'in_progress', 'done'], default: 'todo' },
    priority: { type: String, enum: ['low', 'medium', 'high'], default: 'medium' },
    dueDate: { type: Date, default: null },
    completedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

taskSchema.index({ user: 1, status: 1, dueDate: 1 });
taskSchema.index({ user: 1, priority: 1 });
taskSchema.index({ user: 1, category: 1 });
taskSchema.index({ user: 1, createdAt: -1 });
```

## 6. Seed Data

A seed script (`npm run seed`) will create a demo user with sample categories and tasks, so the live demo and screenshots are never empty.
