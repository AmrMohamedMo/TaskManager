# 08 - UI Design and Wireframes

## 1. Sitemap and Routes

| Route         | Page                                         | Access     | Stories                   |
| ------------- | -------------------------------------------- | ---------- | ------------------------- |
| `/login`      | Login                                        | Guest only | US-2                      |
| `/register`   | Register                                     | Guest only | US-1                      |
| `/`           | Dashboard (summary + recent/overdue tasks)   | Protected  | US-15, US-10              |
| `/tasks`      | Task list (search, filter, sort, pagination) | Protected  | US-6, US-12, US-13, US-14 |
| `/tasks/:id`  | Task details (opens as a drawer or page)     | Protected  | US-6, US-7, US-8, US-9    |
| `/categories` | Manage categories                            | Protected  | US-11                     |
| `/profile`    | Profile and password                         | Protected  | US-4                      |
| `*`           | 404 page                                     | Public     |                           |

Rules: unauthenticated users hitting a protected route are redirected to `/login`; logged-in users hitting `/login` or `/register` are redirected to `/`.

## 2. User Flows

```mermaid
flowchart TD
    A[Open app] --> B{Logged in?}
    B -- No --> C[Login page]
    C -->|No account| D[Register page]
    D --> E[Dashboard]
    C -->|Valid credentials| E
    B -- Yes --> E
    E --> F[Task list]
    F --> G[Create task modal]
    F --> H[Task details]
    H --> I[Edit]
    H --> J[Change status]
    H --> K[Delete with confirm]
    F --> L[Search / Filter / Sort]
    E --> M[Categories]
    E --> N[Profile]
    N --> O[Log out]
    O --> C
```

## 3. Wireframes (low fidelity)

### 3.1 Login / Register

```
+------------------------------------------+
|              TaskManager                 |
|                                          |
|        +--------------------------+      |
|        |  Welcome back            |      |
|        |  [ Email              ]  |      |
|        |  [ Password        (o) ]  |      |
|        |  [      Log in        ]  |      |
|        |  No account? Register    |      |
|        +--------------------------+      |
+------------------------------------------+
```

### 3.2 Layout shell (all protected pages)

```
+----------------------------------------------------------+
| TaskManager   [Dashboard] [Tasks] [Categories]   (Ahmed v)|
+----------------------------------------------------------+
|                                                          |
|                    page content                          |
|                                                          |
+----------------------------------------------------------+
```

On mobile: the nav collapses into a hamburger menu.

### 3.3 Dashboard

```
+----------------------------------------------------------+
| Hello, Ahmed                              [ + New task ] |
|                                                          |
| +--------+ +--------+ +-------------+ +------+ +--------+|
| | Total  | | To do  | | In progress | | Done | |Overdue ||
| |   37   | |   12   | |      5      | |  20  | |   3    ||
| +--------+ +--------+ +-------------+ +------+ +--------+|
|                                                          |
| Overdue & due soon                                       |
| [!] Finish report        High   Due Dec 15   Work        |
| [ ] Call supplier        Med    Due Dec 19   -           |
+----------------------------------------------------------+
```

### 3.4 Task list

```
+----------------------------------------------------------+
| Tasks                                     [ + New task ] |
| [ Search tasks...            ]                           |
| Status [All v] Priority [All v] Category [All v]         |
| Sort by [Due date v] [Asc/Desc]      [x] Overdue only    |
|----------------------------------------------------------|
| ( ) Finish report              High   In progress        |
|     Due Dec 25 | Work                    [Edit] [Delete] |
| ( ) Buy groceries              Low    To do              |
|     No due date | Personal               [Edit] [Delete] |
| (x) Pay rent                   High   Done               |
|----------------------------------------------------------|
|              < 1  2  3  4 >                              |
+----------------------------------------------------------+
```

Empty state: illustration + "No tasks yet. Create your first task." + button.
No-results state: "No tasks match your filters." + "Clear filters" button.

### 3.5 Create / Edit task (modal)

```
+------------------------------------+
| New task                       [x] |
| Title *       [                 ]  |
| Description   [                 ]  |
|               [                 ]  |
| Status        [To do         v]    |
| Priority      [Medium        v]    |
| Due date      [ yyyy-mm-dd    ]    |
| Category      [None          v]    |
|                                    |
|            [Cancel]  [ Save ]      |
+------------------------------------+
```

### 3.6 Categories

```
+----------------------------------------------------------+
| Categories                                               |
| [ New category name      ] [ Add ]                       |
|----------------------------------------------------------|
| Work          (12 tasks)               [Rename] [Delete] |
| Personal      (5 tasks)                [Rename] [Delete] |
+----------------------------------------------------------+
```

Delete confirmation: "Tasks in this category will become uncategorized."

### 3.7 Profile

```
+----------------------------------------------------------+
| Profile                                                  |
| Name   [ Ahmed Ali      ] [ Save ]                       |
| Email  ahmed@example.com (read-only)                     |
|                                                          |
| Change password                                          |
| [ Current ] [ New ] [ Confirm ]  [ Update password ]     |
|                                                          |
| Danger zone:  [ Delete my account ]                      |
+----------------------------------------------------------+
```

## 4. UI States (required for every data-driven screen)

| State      | Behavior                                                    |
| ---------- | ----------------------------------------------------------- |
| Loading    | Skeleton rows or spinner; buttons disabled while submitting |
| Empty      | Friendly message and a clear next action                    |
| Error      | Inline message with a "Retry" action                        |
| Success    | Short toast (e.g. "Task created")                           |
| Validation | Inline message under the field, shown on blur and submit    |

## 5. Component Inventory

| Component                                                       | Used in             |
| --------------------------------------------------------------- | ------------------- |
| `AppLayout`, `Navbar`, `ProtectedRoute`                         | All protected pages |
| `Button`, `Input`, `Select`, `Modal`, `ConfirmDialog`, `Toast`  | Everywhere          |
| `TaskCard` / `TaskRow`, `TaskForm`, `TaskFilters`, `Pagination` | Tasks               |
| `StatusBadge`, `PriorityBadge`, `OverdueFlag`                   | Tasks, dashboard    |
| `StatCard`                                                      | Dashboard           |
| `CategoryForm`, `CategoryList`                                  | Categories          |
| `EmptyState`, `Skeleton`, `ErrorMessage`                        | Everywhere          |

## 6. Visual Design Guidelines

| Item                   | Decision                                                                                    |
| ---------------------- | ------------------------------------------------------------------------------------------- |
| Style                  | Clean, minimal, plenty of whitespace                                                        |
| Font                   | Inter (system font fallback)                                                                |
| Primary color          | One brand color (e.g. indigo) for actions                                                   |
| Status colors          | To do: gray; In progress: blue; Done: green                                                 |
| Priority colors        | Low: gray; Medium: amber; High: red                                                         |
| Overdue                | Red text and icon, not color alone (accessibility)                                          |
| Responsive breakpoints | Mobile < 640px, Tablet 640 to 1024px, Desktop > 1024px                                      |
| Accessibility          | Semantic HTML, visible focus states, labels on all inputs, contrast ratio of at least 4.5:1 |

## 7. Figma Workflow (recommended, 1 to 2 hours)

1. Create a Figma file with three pages: **Wireframes**, **Design System**, **Screens**.
2. Build the wireframes above as grayscale boxes first.
3. Define styles: colors, text styles, spacing scale (4/8/16/24).
4. Build components with variants (Button: primary/secondary/danger; Badge types).
5. Design the screens for **desktop and mobile** using those components.
6. Export two or three screenshots into `docs/assets/` for the README.

Tip: Tailwind's default scale (spacing, colors, breakpoints) matches well with designing in Figma, which makes implementation faster.
