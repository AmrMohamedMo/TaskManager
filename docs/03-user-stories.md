# 03 - User Stories

Format: **As a** _role_, **I want** _goal_, **so that** _benefit_.
Each story has acceptance criteria written as Given / When / Then.

## Epic A: Authentication

### US-1: Register (Must) - FR-1, FR-2

**As a** visitor, **I want** to create an account, **so that** I can keep my tasks private and accessible later.

- Given I am on the register page, when I submit a valid name, email and password, then my account is created and I am logged in.
- Given an account with my email already exists, when I try to register, then I see an error "Email already in use".
- Given I enter a password shorter than 8 characters, when I submit, then I see a validation message and no account is created.

### US-2: Log in (Must) - FR-3, FR-4

**As a** registered user, **I want** to log in, **so that** I can access my tasks.

- Given valid credentials, when I log in, then I am redirected to my task list.
- Given wrong credentials, when I log in, then I see a generic "Invalid email or password" message.
- Given I refresh the page while logged in, then I stay logged in.

### US-3: Log out (Must) - FR-5

**As a** logged-in user, **I want** to log out, **so that** nobody else can use my account on a shared device.

- Given I am logged in, when I click Log out, then my session ends and I am sent to the login page.
- Given I am logged out, when I open a protected page, then I am redirected to login.

### US-4: Manage profile (Should) - FR-6, FR-7

**As a** user, **I want** to update my name and password, **so that** my account info stays correct and secure.

- Given I am on the profile page, when I change my name, then it is saved and shown in the header.
- Given I enter my current password and a valid new one, when I submit, then my password is changed.

## Epic B: Task Management

### US-5: Create a task (Must) - FR-9

**As a** user, **I want** to add a task with details, **so that** I do not forget it.

- Given I am logged in, when I submit a title, then the task is created with status `todo` and priority `medium`.
- Given I leave the title empty, when I submit, then I see a validation error.
- Given I fill optional fields (description, priority, due date, category), when I submit, then they are saved.

### US-6: View my tasks (Must) - FR-10, FR-11

**As a** user, **I want** to see a list of my tasks, **so that** I know what I need to do.

- Given I have tasks, when I open the list, then I see only my tasks.
- Given I have no tasks, when I open the list, then I see an empty state with a prompt to create one.
- Given I click a task, then I see its full details.

### US-7: Edit a task (Must) - FR-12

**As a** user, **I want** to edit a task, **so that** I can keep it up to date.

- Given an existing task, when I change a field and save, then the change is persisted and shown.
- Given a task that belongs to another user, when I try to edit it via the API, then I receive 404 or 403.

### US-8: Change task status (Must) - FR-14

**As a** user, **I want** to move a task between To Do, In Progress and Done, **so that** I can track progress.

- Given a task, when I change its status, then the list and dashboard reflect it immediately.

### US-9: Delete a task (Must) - FR-13

**As a** user, **I want** to delete a task, **so that** my list stays clean.

- Given a task, when I click Delete and confirm, then the task is permanently removed.
- Given I cancel the confirmation, then nothing is deleted.

### US-10: See overdue tasks (Should) - FR-16

**As a** user, **I want** overdue tasks highlighted, **so that** I notice them.

- Given a task with a past due date and status not `done`, then it is visually flagged as overdue.
- Given the task is marked `done`, then the overdue flag disappears.

## Epic C: Organization

### US-11: Manage categories (Should) - FR-17, FR-18, FR-19

**As a** user, **I want** to group tasks into categories, **so that** I can organize my work.

- Given I create a category, then I can assign tasks to it.
- Given I delete a category, then its tasks remain and become uncategorized.
- Given I create a category name that I already have, then I see an error.

### US-12: Search tasks (Must) - FR-20

**As a** user, **I want** to search by keyword, **so that** I can find a task quickly.

- Given I type a keyword, then only tasks whose title or description match are shown.
- Given no tasks match, then I see a "no results" state.

### US-13: Filter and sort (Must) - FR-21, FR-22

**As a** user, **I want** to filter by status, priority and category and sort by date or priority, **so that** I can focus on what matters.

- Given I select a filter, then the list shows only matching tasks.
- Given I combine filters and search, then all conditions apply together.
- Given I choose a sort option, then the list is reordered accordingly.

### US-14: Pagination (Must) - FR-23

**As a** user with many tasks, **I want** the list paginated, **so that** the page stays fast.

- Given more tasks than the page size, then I can navigate between pages.
- Given I change a filter, then I return to page 1.

## Epic D: Dashboard

### US-15: Summary overview (Could) - FR-24

**As a** user, **I want** a summary of my tasks by status, **so that** I get a quick picture of my workload.

- Given I open the dashboard, then I see counts for total, to do, in progress, done and overdue tasks.

## Story Summary by Priority

| Priority | Stories                                                             |
| -------- | ------------------------------------------------------------------- |
| Must     | US-1, US-2, US-3, US-5, US-6, US-7, US-8, US-9, US-12, US-13, US-14 |
| Should   | US-4, US-10, US-11                                                  |
| Could    | US-15                                                               |
