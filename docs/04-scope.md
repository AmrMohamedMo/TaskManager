# 04 - Project Scope

## 1. In Scope (v1.0 MVP)

| Area         | Included                                                                      |
| ------------ | ----------------------------------------------------------------------------- |
| Auth         | Register, login, logout, session persistence, profile update, change password |
| Tasks        | Full CRUD, status, priority, due date, overdue flag                           |
| Organization | Categories (CRUD, assign to tasks)                                            |
| Discovery    | Search, filter, sort, pagination                                              |
| Dashboard    | Summary counts                                                                |
| Quality      | Input validation, rate limiting, automated tests, linting, CI                 |
| Delivery     | Docker setup, deployed live demo, README, API docs                            |

## 2. Out of Scope (candidates for v2.0)

- Sharing tasks and team collaboration
- Email or push notifications and reminders
- Drag and drop Kanban board
- Recurring tasks
- File attachments
- Dark mode and multi-language support
- Social login (Google, GitHub)
- Native mobile apps

## 3. Assumptions

- The user has a modern browser and internet access.
- Each user manages only their own tasks.
- Free-tier hosting is sufficient for demo traffic.

## 4. Milestones and Deliverables

| Milestone                    | Deliverables                                                                                      | Exit criteria                              |
| ---------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| **M0: Docs and Design**      | Project brief, requirements, user stories, scope, architecture diagram, ERD, API spec, wireframes | All docs reviewed and committed to `docs/` |
| **M1: Setup and Auth**       | Repo structure, ESLint, Prettier, Husky, CI pipeline, Docker, auth endpoints and pages            | US-1, US-2, US-3 pass; CI green            |
| **M2: Tasks and Categories** | Task and category APIs, task UI, ownership checks                                                 | US-5 to US-9, US-11 pass                   |
| **M3: Discovery and Polish** | Search, filter, sort, pagination, overdue flag, dashboard, loading and error states               | US-10, US-12 to US-15 pass                 |
| **M4: Release**              | Test coverage target, E2E tests, deployment, Sentry, final README with screenshots                | Live demo works; Definition of Done met    |

## 5. Workflow Rules

- **Branching:** GitHub Flow. `main` is always deployable; work happens in `feature/*`, `fix/*` branches merged via pull request.
- **Commits:** Conventional Commits, e.g. `feat(auth): add login endpoint`, `fix(tasks): correct due date filter`.
- **Pull requests:** each PR links to an issue, passes CI, and is self-reviewed against a checklist.
- **Task tracking:** each user story becomes a GitHub Issue on a GitHub Projects board (Backlog, In Progress, Review, Done).
- **Versioning:** Semantic Versioning, tagged releases (v1.0.0 for the MVP).

## 6. Definition of Done

A story is done only when:

1. Code is merged to `main` through a pull request.
2. Acceptance criteria in `03-user-stories.md` are verified.
3. Automated tests are written and passing.
4. Lint and formatting checks pass.
5. API changes are reflected in the OpenAPI spec.
6. Relevant docs and README are updated.
7. No secrets or debug code are committed.

## 7. Change Control

Any new feature request during v1.0 is recorded as a GitHub Issue labeled `v2`. It does not enter the current milestone unless something of equal size is removed.

## 8. Planned Repository Structure (to be finalized in the Design phase)

```
taskflow/
├── docs/
│   ├── 01-project-brief.md
│   ├── 02-requirements.md
│   ├── 03-user-stories.md
│   └── 04-scope.md
├── client/        # React app
├── server/        # Express API
├── docker-compose.yml
├── .github/workflows/
└── README.md
```
