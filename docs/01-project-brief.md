# 01 - Project Brief

|                  |               |
| ---------------- | ------------- |
| **Project name** | TaskManager   |
| **Version**      | 1.0 (MVP)     |
| **Author**       | _Amr Mohamed_ |
| **Status**       | Draft         |
| **Last updated** | 2026-12-18    |

## 1. Overview

TaskManager is a full-stack web application that helps individuals organize their work. Users can create, categorize, prioritize and track tasks from any device through a clean, responsive interface.

The project is built as a professional-grade portfolio piece: it follows a real software development lifecycle (requirements, design, implementation, testing, deployment) and is fully documented.

## 2. Problem Statement

People keep their tasks scattered across notes, chat messages and memory. This leads to missed deadlines and no clear view of what matters most. Existing tools are often too heavy (many features, steep learning curve) for personal use.

## 3. Goals

| ID  | Goal                                                                                |
| --- | ----------------------------------------------------------------------------------- |
| G1  | Let a user manage the full lifecycle of a task in under 3 clicks per action.        |
| G2  | Provide a secure, account-based experience (each user sees only their own data).    |
| G3  | Offer fast search, filtering and sorting so users find tasks instantly.             |
| G4  | Ship a production-quality codebase: tested, documented, containerized and deployed. |

## 4. Non-Goals (for v1.0)

- Team collaboration and task sharing.
- Notifications and email reminders.
- Native mobile apps.

## 5. Target Users

| Persona                  | Description                       | Main need                               |
| ------------------------ | --------------------------------- | --------------------------------------- |
| **Student / Freelancer** | Handles several deadlines at once | See what is due soon and what is urgent |
| **Professional**         | Manages daily work items          | Organize tasks by category and priority |

## 6. Success Criteria

- A new user can register and create their first task in under 1 minute.
- All Must-have user stories pass their acceptance criteria.
- Backend test coverage of at least 70% on core logic (auth and tasks).
- Application is deployed publicly with a working live demo link.
- Setup from a fresh clone works with a single command (`docker-compose up`).

## 7. Technology Stack

| Layer      | Technology                                                   |
| ---------- | ------------------------------------------------------------ |
| Frontend   | React, React Router, Axios, (UI library TBD in design phase) |
| Backend    | Node.js, Express                                             |
| Database   | MongoDB (Mongoose ODM), MongoDB Atlas in production          |
| Auth       | JWT stored in httpOnly cookie, bcrypt for password hashing   |
| Validation | Zod or Joi                                                   |
| Testing    | Jest, Supertest, Playwright (E2E)                            |
| DevOps     | Docker, docker-compose, GitHub Actions                       |
| Hosting    | Vercel (frontend), Render (backend), MongoDB Atlas           |
| Docs       | Markdown, Mermaid diagrams, Swagger (OpenAPI)                |

## 8. Constraints and Assumptions

- Solo developer; part-time availability.
- Free-tier hosting only.
- English UI for v1.0.
- Modern evergreen browsers only (latest Chrome, Firefox, Safari, Edge).

## 9. High-Level Timeline

| Milestone | Content                               | Target |
| --------- | ------------------------------------- | ------ |
| M0        | Documentation and design              | Week 1 |
| M1        | Project setup, CI, auth               | Week 2 |
| M2        | Tasks CRUD, categories                | Week 3 |
| M3        | Search, filter, pagination, UI polish | Week 4 |
| M4        | Testing, deployment, final docs       | Week 5 |

## 10. Risks

| Risk                                   | Impact                 | Mitigation                                 |
| -------------------------------------- | ---------------------- | ------------------------------------------ |
| Scope creep                            | Project never finishes | Strict MVP scope (see `04-scope.md`)       |
| Free-tier hosting limits (cold starts) | Slow first load        | Document it; add a health-check ping       |
| Security mistakes in auth              | Data exposure          | Follow OWASP basics; code review checklist |
