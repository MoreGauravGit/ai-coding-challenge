# AI Coding Challenge

## Overview

This repository contains solutions for two independent tasks from the AI
Technical Coding Challenge.

### Task 1 — Profile Settings Form

A responsive React profile settings form with client-side validation for:

- Display name
- Optional phone number
- Optional website URL
- Bio length limit

The form provides accessible labels, inline validation messages, responsive
layout, disabled submission while invalid, and a success message after a
valid submission.

### Task 2 — Cache Stale Reads

A TypeScript cache/data-fetch layer that addresses stale and cross-user data
by using query-aware cache keys and invalidating cached data after successful
mutations.

The cache layer uses mocked `fetch` in tests and logs cache hits, misses,
mutation timestamps, and network errors.

The two tasks are intentionally separated so they can be developed, tested,
and explained independently.

---

## Technology Stack

- React
- TypeScript
- Vite
- Vitest
- React Testing Library
- Plain CSS

No backend, database, Redux, React Query, UI framework, or unnecessary
third-party libraries are used.

---

# Project Structure

```text
ai-coding-challenge/
│
├── src/
│   ├── profile/
│   │   ├── ProfileForm.tsx
│   │   ├── profileValidation.ts
│   │   ├── profile.css
│   │   └── types.ts
│   │
│   └── cache/
│       ├── cacheClient.ts
│       └── cacheKeys.ts
│
├── tests/
│   ├── ProfileForm.test.tsx
│   ├── profileValidation.test.ts
│   ├── cacheKeys.test.ts
│   ├── cacheClient.test.ts
│   └── setup.ts
│
├── prompt.md
├── README.md
├── .env.example
├── .gitignore
├── package.json
└── vite.config.ts