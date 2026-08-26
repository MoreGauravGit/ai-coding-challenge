# AI Coding Challenge — Prompt Log

## 1. Planning

Act as a senior TypeScript engineer.

I have 120 minutes to complete two coding tasks. Review the challenge
requirements and suggest a simple stack, folder structure, implementation
order, testing approach, and Git/documentation plan.

Keep the solution modular, testable, and easy to explain. Do not implement
anything yet.

---

## 2. Task 1 — Profile Settings Form

Act as a senior React/TypeScript engineer.

Implement Task 1 only: a responsive profile form with:
- required display name
- optional phone with country-code validation
- optional website requiring http/https
- bio length limit
- inline accessible errors
- disabled submit while invalid
- valid values preserved after other-field errors
- URL error cleared after correction
- success message after valid submission

Example: `example.com` must fail with a message such as
`Enter a valid URL including http/https`.

Keep validation separate from the UI, use TypeScript, and do not implement
Task 2 or add unnecessary libraries.

Add tests and run them. Fix real failures without weakening the tests.

---

## 3. Task 1 — Review

Review Task 1 against the original requirements.

Check validation, accessibility, responsive behavior, inline errors, submit
state, URL correction, field retention, and successful submission.

Fix only actual issues and rerun the tests.

---

## 4. Task 2 — Cache Stale Reads

Act as a senior TypeScript engineer specializing in API caching.

Implement Task 2 using mocked `fetch`.

The cache must:
- include path and query parameters in its key
- isolate users using `userId`
- normalize query parameter ordering
- cache successful GET responses
- avoid caching failed GET responses
- invalidate affected data after successful POST
- preserve cache after failed POST
- log hits, misses, and mutation timestamps

Example:

`/users?userId=101` and `/users?userId=102` must never share cached data.

Keep Task 1 unchanged and avoid unnecessary libraries.

Add tests and run the full suite.

---

## 5. Task 2 — Debug

The fresh-data test fails for:

```text
GET  /users?userId=101
POST /users/1?userId=101
GET  /users?userId=101