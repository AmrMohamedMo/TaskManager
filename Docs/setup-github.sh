#!/usr/bin/env bash
# Creates labels, milestones and issues for TaskManager.
# Requirements: GitHub CLI (https://cli.github.com) and `gh auth login` done.
# Usage: run from INSIDE your cloned repo:  bash docs/setup-github.sh
set -euo pipefail

gh repo view >/dev/null 2>&1 || { echo "Run this inside your repo folder (and run 'gh auth login' first)."; exit 1; }

echo "Creating labels..."
label() { gh label create "$1" --color "$2" --description "$3" --force >/dev/null; }
label "must"     "b60205" "MoSCoW: Must have"
label "should"   "fbca04" "MoSCoW: Should have"
label "could"    "0e8a16" "MoSCoW: Could have"
label "backend"  "1d76db" "Server / API work"
label "frontend" "5319e7" "Client / UI work"
label "devops"   "006b75" "CI/CD, Docker, deployment"
label "docs"     "c5def5" "Documentation"
label "testing"  "d4c5f9" "Automated tests"
label "v2"       "ededed" "Out of scope for v1.0"

echo "Creating milestones..."
milestone() { gh api repos/:owner/:repo/milestones -f title="$1" -f description="$2" --silent || true; }
milestone "M0 - Docs and Design"        "Documentation, architecture, API spec, wireframes"
milestone "M1 - Setup and Auth"         "Repo tooling, CI, Docker, authentication"
milestone "M2 - Tasks and Categories"   "Task and category APIs and UI"
milestone "M3 - Discovery and Polish"   "Search, filter, sort, pagination, dashboard, UX states"
milestone "M4 - Release"                "Tests, deployment, monitoring, final docs"

issue() { # title | labels | milestone | body
  gh issue create --title "$1" --label "$2" --milestone "$3" --body "$4" >/dev/null
  echo "  + $1"
}

echo "Creating issues..."

# ---------- M0 ----------
issue "Finalize UI design in Figma" "docs,frontend,should" "M0 - Docs and Design" \
"Design wireframes, design system and screens (desktop + mobile) following docs/08-ui-wireframes.md.

**Done when:** screenshots exported to docs/assets/ and linked in the README."

# ---------- M1 ----------
issue "Set up repository structure and tooling" "devops,must" "M1 - Setup and Auth" \
"Create client/ and server/ per docs/05-architecture.md. Add ESLint, Prettier, Husky, lint-staged, commitlint, .gitignore, .env.example.

**Done when:** lint and format run on commit; commit messages are validated."
issue "Add Docker and docker-compose" "devops,must" "M1 - Setup and Auth" \
"Dockerfiles for client and server plus docker-compose with MongoDB. Requirement: NFR-19.

**Done when:** \`docker-compose up\` starts the whole stack."
issue "Add CI pipeline (GitHub Actions)" "devops,must" "M1 - Setup and Auth" \
"Run lint and tests on every pull request. Requirement: NFR-16.

**Done when:** PRs show a passing CI check."
issue "Backend foundation: config, error handling, health endpoint" "backend,must" "M1 - Setup and Auth" \
"Env validation, MongoDB connection, AppError class, central error handler, asyncHandler, helmet, CORS, rate limiting, pino logging, GET /health. Requirements: NFR-4 to NFR-7, NFR-22."
issue "US-1: Register" "must,backend,frontend" "M1 - Setup and Auth" \
"As a visitor, I want to create an account so that I can keep my tasks private.

Requirements: FR-1, FR-2.

**Acceptance criteria**
- [ ] Valid name, email, password creates the account and logs me in
- [ ] Duplicate email shows 'Email already in use'
- [ ] Password shorter than 8 characters is rejected with a message"
issue "US-2: Log in" "must,backend,frontend" "M1 - Setup and Auth" \
"As a registered user, I want to log in so that I can access my tasks.

Requirements: FR-3, FR-4.

**Acceptance criteria**
- [ ] Valid credentials redirect to the task list
- [ ] Wrong credentials show a generic 'Invalid email or password'
- [ ] Refreshing the page keeps me logged in"
issue "US-3: Log out and protected routes" "must,backend,frontend" "M1 - Setup and Auth" \
"As a logged-in user, I want to log out so that nobody else can use my account.

Requirements: FR-5.

**Acceptance criteria**
- [ ] Log out ends the session and redirects to login
- [ ] Protected pages redirect to login when logged out"

# ---------- M2 ----------
issue "US-5: Create a task" "must,backend,frontend" "M2 - Tasks and Categories" \
"Requirements: FR-9.

**Acceptance criteria**
- [ ] Title only creates a task with status todo and priority medium
- [ ] Empty title shows a validation error
- [ ] Optional fields (description, priority, due date, category) are saved"
issue "US-6: View my tasks" "must,backend,frontend" "M2 - Tasks and Categories" \
"Requirements: FR-10, FR-11.

**Acceptance criteria**
- [ ] I see only my own tasks
- [ ] Empty state is shown when I have no tasks
- [ ] Clicking a task shows its details"
issue "US-7: Edit a task" "must,backend,frontend" "M2 - Tasks and Categories" \
"Requirements: FR-12, NFR-3.

**Acceptance criteria**
- [ ] Changes to any field are saved and shown
- [ ] Editing another user's task via the API returns 404"
issue "US-8: Change task status" "must,backend,frontend" "M2 - Tasks and Categories" \
"Requirements: FR-14.

**Acceptance criteria**
- [ ] Status can move between To Do, In Progress and Done
- [ ] completedAt is set when Done and cleared otherwise"
issue "US-9: Delete a task" "must,backend,frontend" "M2 - Tasks and Categories" \
"Requirements: FR-13.

**Acceptance criteria**
- [ ] Delete with confirmation removes the task
- [ ] Cancelling the confirmation deletes nothing"
issue "US-11: Manage categories" "should,backend,frontend" "M2 - Tasks and Categories" \
"Requirements: FR-17, FR-18, FR-19.

**Acceptance criteria**
- [ ] Create, rename, delete categories
- [ ] Assign a task to a category
- [ ] Deleting a category keeps its tasks (uncategorized)
- [ ] Duplicate category name is rejected"

# ---------- M3 ----------
issue "US-4: Manage profile" "should,backend,frontend" "M3 - Discovery and Polish" \
"Requirements: FR-6, FR-7.

**Acceptance criteria**
- [ ] Name can be updated
- [ ] Password can be changed with the current password"
issue "US-10: Highlight overdue tasks" "should,backend,frontend" "M3 - Discovery and Polish" \
"Requirements: FR-16.

**Acceptance criteria**
- [ ] Past due date and not done shows an overdue flag
- [ ] Marking the task done removes the flag"
issue "US-12: Search tasks" "must,backend,frontend" "M3 - Discovery and Polish" \
"Requirements: FR-20. See ADR-4.

**Acceptance criteria**
- [ ] Keyword matches title or description (partial, case-insensitive)
- [ ] 'No results' state is shown when nothing matches"
issue "US-13: Filter and sort" "must,backend,frontend" "M3 - Discovery and Polish" \
"Requirements: FR-21, FR-22.

**Acceptance criteria**
- [ ] Filter by status, priority, category (including none)
- [ ] Filters and search combine
- [ ] Sort by due date, priority, created date"
issue "US-14: Pagination" "must,backend,frontend" "M3 - Discovery and Polish" \
"Requirements: FR-23, NFR-9.

**Acceptance criteria**
- [ ] Page navigation works with correct totals
- [ ] Changing a filter returns to page 1"
issue "US-15: Dashboard summary" "could,backend,frontend" "M3 - Discovery and Polish" \
"Requirements: FR-24.

**Acceptance criteria**
- [ ] Counts for total, to do, in progress, done, overdue"
issue "Loading, empty and error states everywhere" "must,frontend" "M3 - Discovery and Polish" \
"Requirements: NFR-10 to NFR-13. Skeletons, empty states, error with retry, toasts, responsive layout, accessibility pass."

# ---------- M4 ----------
issue "Reach 70% backend test coverage" "testing,backend,must" "M4 - Release" \
"Jest + Supertest with mongodb-memory-server for auth and tasks. Requirement: NFR-15."
issue "E2E tests for core flows (Playwright)" "testing,must" "M4 - Release" \
"Register, login, create task, change status, filter, delete, logout."
issue "Swagger UI from openapi.yaml" "backend,docs,should" "M4 - Release" \
"Serve interactive API docs at /api-docs. Requirement: NFR-17."
issue "Deploy: Render + Vercel + MongoDB Atlas with CD" "devops,must" "M4 - Release" \
"Automated deploy from main, Vercel rewrite proxy for /api (ADR-2). Requirement: NFR-20."
issue "Add Sentry monitoring" "devops,should" "M4 - Release" \
"Capture frontend and backend errors in production. Requirement: NFR-21."
issue "Final README with screenshots and live demo link" "docs,must" "M4 - Release" \
"Overview, features, tech stack, architecture diagram, setup instructions, live demo link, screenshots, API docs link."
issue "Seed script for demo data" "backend,should" "M4 - Release" \
"npm run seed creates a demo user with sample categories and tasks."

echo ""
echo "Done. Next: create a GitHub Project board (Projects tab > New project > Board)"
echo "and enable the built-in workflow that auto-adds issues from this repo."
