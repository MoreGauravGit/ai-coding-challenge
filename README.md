# AI Coding Challenge

## Overview

This repository contains two independent challenge tasks:

1. **Profile Settings Form** — client-side validation, accessible labels, inline errors, and a success banner after a valid submit. Implemented in `src/profile/`.
2. **Cache Stale Reads** — not implemented yet.

## Setup and Running

Prerequisites: Node.js 20 or later.

```bash
npm install
npm run dev
```

The dev server URL is printed in the terminal (Vite default is `http://localhost:5173`).

```bash
npm run test:run
npm run build
```

Environment variables: copy `.env.example` to `.env` if you add secrets later. `.env` is listed in `.gitignore`. No API keys are required for the current scaffold.

## Architecture and Design Choices

- **One app, two feature folders.** `src/profile/` is Task 1. `src/cache/` is Task 2. They do not share state.
- **Validation and cache logic as plain TypeScript** so they can be unit-tested without a browser (forms still use React Testing Library).
- **Task 1:** validation lives in `profileValidation.ts`; `ProfileForm.tsx` only renders fields, inline errors, and the submit/success UI. Display name is required. Phone and website are optional. Bio has a 160-character limit (empty is allowed). Submit stays disabled until `isProfileValid` is true.
- **Task 2 (not implemented):** cache keys include query parameters (including `userId`) so a pathname-only key cannot mix users; invalidate after a successful POST so the next GET list is fresh. ETag is not in the initial MVP.
- **No backend, database, or data-fetching library** in this challenge.

Details will be updated as each task is implemented. Do not treat items above as done until the code and tests exist.

## Trade-offs and Future Work

- **Trade-off:** a Vite SPA is enough to demonstrate the form and a mocked cache client; there is no production API.
- **Trade-off:** cache invalidation is simpler to explain and test than a full HTTP cache (ETag/304). ETag may be added later if time remains.
- **Future work:** Task 2 cache client and its tests.
### Bio Length Assumption

The challenge requires a bio length limit but does not specify a numeric
maximum. We use a 160-character maximum as an implementation assumption.
