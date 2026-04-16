# Agents Project Example

A practical example of how to use AI coding assistants with **custom agents**, **reusable skills**, and **repository instructions** to build a backend project from scratch.

## Overview

This repository demonstrates a workflow where different AI agents contribute to development tasks, each with specific responsibilities and access to reusable skills. The goal is to show how structured instructions can guide AI assistants to produce consistent, production-ready code.

## Project Structure

```
.github/
  agents/                  # Custom agent definitions
    backend-developer.agent.md
    reviewer.agent.md
  skills/                  # Reusable skill definitions
    create-rest-endpoint/
    create-tests/
  copilot-instructions.md  # Global repository instructions
docs/
  architecture.md          # Architecture documentation
  project-overview.md      # Project goals
src/
  app.ts                   # Express application
  server.ts                # Server entry point
  routes/                  # HTTP route definitions
  controllers/             # Request/response handlers
  services/                # Business logic
tests/                     # Automated tests
```

## Agents

Agents are specialized AI personas with defined responsibilities and access to specific skills.

### Backend Developer

**File:** `.github/agents/backend-developer.agent.md`

Responsible for implementing backend features following project rules.

**Responsibilities:**
- Implement backend features
- Respect repository instructions
- Reuse existing patterns and files
- Use available skills when relevant
- Write clean, production-ready code

**Available skills:** Create REST Endpoint, Create Tests

### Reviewer

**File:** `.github/agents/reviewer.agent.md`

Reviews generated code and suggests improvements before production.

**Responsibilities:**
- Review new code before production
- Detect inconsistencies with project instructions
- Suggest improvements in readability, structure, and error handling
- Identify missing test cases or edge cases
- Keep feedback practical and grounded

## Skills

Skills are reusable instructions for common tasks. Agents use them to maintain consistency across the codebase.

### Create REST Endpoint

**File:** `.github/skills/create-rest-endpoint/SKILL.md`

Use when implementing a backend endpoint.

**Instructions:**
- Follow existing project architecture
- Create route, controller, and service files
- Use TypeScript with proper types
- Handle errors properly
- Reuse existing patterns

**Output:** Route file, Controller file, Service file

### Create Tests

**File:** `.github/skills/create-tests/SKILL.md`

Use when generating tests for a feature.

**Instructions:**
- Use the project's testing framework (Jest)
- Cover the happy path first
- Suggest useful edge cases
- Mock dependencies when appropriate
- Keep tests readable

**Output:** Test file with covered scenarios

## Architecture

This project follows a simple layered backend structure:

| Layer | Purpose |
|-------|---------|
| **Routes** | Define HTTP endpoints |
| **Controllers** | Receive requests and return responses |
| **Services** | Contain business logic |

## Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript (strict mode)
- **Framework:** Express 5
- **Testing:** Jest + Supertest
- **Security:** Helmet

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Starts the server with hot-reload at `http://localhost:3000`

### Production

```bash
npm run build
npm start
```

### Testing

```bash
npm test
```

## Available Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/` | Health check |
| GET | `/users` | Get all users |

## Repository Instructions

Global coding rules are defined in `.github/copilot-instructions.md`:

- Use TypeScript in all source files
- Avoid `any` type unless explicitly justified
- Prefer layered architecture: route -> controller -> service
- Use async/await instead of `.then()`
- Handle errors with try/catch and proper HTTP status codes
- Keep functions small, readable, and focused
- Prefer simple, production-ready code over clever abstractions
- Reuse existing patterns before introducing new ones

## License

ISC
