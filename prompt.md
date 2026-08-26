# AI prompts used in this challenge

Prompts below are the user messages given to the coding assistant. Assistant replies are omitted.

---

## Prompt 1 — Initial analysis (do not implement)

I am working on an AI Coding Challenge with a strict 120-minute time limit.

I want you to act as a senior software engineer and help me build the solution incrementally.

IMPORTANT:
Do NOT implement the challenge tasks yet.

First inspect the repository and analyze the requirements.

CHALLENGE REQUIREMENTS:

The solution should:
- prioritize the MVP first
- have clean production-quality code
- maintain a clean project structure
- separate concerns
- follow standard TypeScript/JavaScript practices
- have graceful error handling
- validate user input
- handle network/external service failures
- have unit tests
- have good UI/UX
- have clear documentation
- never hardcode credentials
- use environment variables when credentials are required
- keep .env in .gitignore
- contain prompt.md in the root repository
- contain a comprehensive README.md
- use meaningful Git commits

TASK 1 — PROFILE SETTINGS FORM

Create a profile settings form with:
- display name
- phone with country-code pattern validation
- website URL validation
- bio length limit
- inline validation errors
- disable submit until valid
- responsive layout
- accessible labels
- clear validation messages
- success toast or banner after valid submission
- valid fields must not be cleared when another field fails

TASK 2 — CACHE STALE READS

Debug a data-fetching layer where:
- POST updates data
- GET list sometimes returns stale results
- cache keys may be incorrect
- query parameters must be handled correctly
- cache invalidation and/or ETag handling may be required
- mocked fetch should be used
- logs should show cache hits/misses and mutation timestamps
- a successful mutation must result in a fresh list

FIRST, DO ONLY THE FOLLOWING:

1. Analyze both tasks.
2. Recommend an appropriate technology stack.
3. Propose the project/folder structure.
4. Explain how Task 1 and Task 2 should be separated.
5. Identify the MVP for each task.
6. Identify important edge cases.
7. Identify the unit tests we should write.
8. Identify the error-handling strategy.
9. Identify the order in which we should implement everything within 120 minutes.
10. Identify any unnecessary features we should avoid.

DO NOT:
- implement Task 1
- implement Task 2
- generate large amounts of code
- install unnecessary dependencies
- create unnecessary architecture

After your analysis, STOP and wait for my approval.

I want to review your plan before implementation begins.

---

## Prompt 2 — Development plan (do not implement)

I am starting an AI Coding Challenge.

I have already created a Git repository named:
ai-coding-challenge

You are helping me develop the solution using AI-assisted coding.

IMPORTANT:
Do NOT implement the challenge tasks yet.
Do NOT create unnecessary files.
Do NOT install unnecessary dependencies.

First, analyze the challenge requirements and prepare a development plan.

CHALLENGE GUIDELINES:

- Total time available: 120 minutes.
- MVP must be completed first.
- The solution should be production-quality, not a quick throwaway implementation.
- Maintain a clean project structure.
- Separate concerns.
- Follow standard JavaScript/TypeScript practices.
- Implement graceful error handling.
- Validate user input.
- Handle network/external service failures appropriately.
- Include unit tests.
- Provide good UI/UX.
- Never hardcode credentials.
- Use environment variables for credentials when needed.
- .env must be included in .gitignore.
- The root of the Git repository must contain prompt.md.
- prompt.md must contain all AI prompts used during the challenge.
- The repository must contain a comprehensive README.md.
- README must include:
  1. Overview
  2. Setup and Running
  3. Architecture and Design Choices
  4. Trade-offs and Future Work
- Use meaningful, atomic Git commits.
- I must be able to explain and defend the code during a live evaluation.
- I may be asked to make a small modification or debug the code during the live evaluation.

CHALLENGE TASK 1:

Title: Profile Settings Form

Requirements:
- Create a profile settings form.
- Display name field.
- Phone field with country-code pattern validation.
- Website URL field.
- Bio field with a length limit.
- Show inline validation errors.
- Error messages should be specific and close to the relevant field.
- Disable submit until the form is valid.
- Keep the form responsive.
- Use accessible labels.
- Valid fields must not be cleared when another field fails.
- On valid submission, show a success toast or banner.
- Example: example.com without http/https should fail URL validation with a helpful message.
- Correcting the URL should clear the error on blur or change.

CHALLENGE TASK 2:

Title: Cache Stale Reads

Requirements:
- Debug a small data-fetching layer that returns stale results after mutations.
- A user performs a POST update.
- A subsequent GET list sometimes returns old values.
- Investigate cache keys.
- Investigate cache invalidation.
- Investigate ETag handling if appropriate.
- Run with mocked fetch.
- Logs should show cache hits/misses and mutation timestamps.
- After a successful mutation, the user should receive a fresh list.
- Cache keys must correctly account for query parameters.
- Prevent stale or cross-user results caused by using only the base URL as a cache key.

YOUR CURRENT TASK:

Do NOT implement Task 1 or Task 2.

Instead:

1. Inspect the empty repository.
2. Recommend the most suitable technology stack for completing both tasks within 120 minutes.
3. Explain why you recommend that stack.
4. Propose a clean folder structure.
5. Explain how Task 1 and Task 2 should be organized.
6. Identify the MVP for each task.
7. Identify important edge cases.
8. Identify the unit tests we should eventually create.
9. Identify the error-handling approach.
10. Create a realistic 120-minute development plan.
11. Identify anything that should NOT be built because it would waste time.
12. Explain how we can keep the implementation simple enough to defend during the live evaluation.

IMPORTANT:
Do not start coding yet.

After giving me the plan, STOP and wait for my approval.

---

## Prompt 3 — Scaffold only (this step)

Approved.

Proceed with the plan with these decisions:

1. Use React + TypeScript + Vite.
2. Use Vitest + React Testing Library for tests.
3. Use plain CSS.
4. Keep Task 1 and Task 2 separated as proposed.
5. Prioritize MVP and correctness.
6. For Task 2, use cache invalidation as the MVP freshness strategy.
7. Do NOT implement ETag handling initially.
8. Only consider ETag later if all MVP functionality and tests are complete and we have enough time.
9. Do not add a database, backend, React Query, Redux, UI framework, authentication, Docker, or other unnecessary dependencies.
10. Keep the implementation simple enough for a live technical defense.
11. Create the initial project scaffold and required root files.
12. Create/update prompt.md with the actual planning prompts used so far.
13. Create a README skeleton containing the required sections, but do not write exaggerated or unsupported claims.
14. Do not implement Task 1 or Task 2 yet.

After scaffolding:
- show me the final folder structure
- show me the files created
- show me package.json dependencies
- explain what each important file is for

Then STOP.

---

## Prompt 4 — Task constraint (source of truth)

IMPORTANT TASK CONSTRAINT

The two task descriptions provided in the challenge are the source of truth.

Do not add requirements that are not stated in the task descriptions unless they are necessary for implementation, testing, accessibility, error handling, or maintainability.

TASK 1 MUST specifically preserve these requirements:

- Display name
- Phone with country-code pattern
- Website URL
- Bio length limit
- Phone and website are optional inputs
- Client-side validation
- Inline errors
- Errors near the relevant field
- Clear and specific error messages
- Submit disabled until valid
- Responsive form
- Accessible labels
- Valid fields must not be cleared when another field fails
- Success toast/banner on valid submit
- Inline errors otherwise
- example.com without http/https must fail
- Correcting the URL must clear the error on blur or change

TASK 2 MUST specifically preserve these requirements:

- Debug the data-fetch layer
- POST update followed by GET list must return fresh data
- Investigate cache keys, invalidation and/or ETag handling
- Use mocked fetch
- Logs must show cache hits/misses
- Logs must show mutation timestamps
- Cache behavior must be predictable after updates
- Cache keys must not incorrectly ignore relevant query parameters
- The supplied example of URL-only memoization and userId query parameters must be handled
- Prevent stale/cross-user results caused by the incorrect cache key

Do not mark a requirement as complete unless the implementation actually satisfies it.

---

## Prompt 5 — Implement Task 1 only

Now implement TASK 1 ONLY: Profile Settings Form.

The exact Task 1 description from the challenge is the source of truth.

Do not implement Task 2.

TASK 1:

Create a profile settings form with client-side validation for:

- display name
- phone with country code pattern
- website URL
- bio length limit

Requirements:

1. Phone is optional.
2. Website URL is optional.
3. If phone is provided, validate its country-code pattern.
4. If website is provided, validate that it is a URL using http:// or https://.
5. "example.com" without http:// or https:// must fail validation.
6. The URL error should clearly explain the problem, for example:
   "Enter a valid URL including http/https".
7. Bio must enforce the required length limit.
8. Show validation errors inline.
9. Errors must appear near the relevant field.
10. Error messages must clearly explain what failed and why.
11. Disable submit until the form is valid.
12. Keep the form responsive.
13. Use accessible labels and appropriate form semantics.
14. Valid fields must not be cleared when another field fails.
15. On valid submit, show a success toast or banner.
16. On invalid input, show inline errors.
17. When an invalid URL is corrected, clear its error on blur or change.

IMPLEMENTATION:

- Inspect the existing scaffold before changing files.
- Keep Task 1 code inside src/profile/.
- Keep validation logic separate from the UI where appropriate.
- Use TypeScript.
- Do not add unnecessary libraries.
- Do not add a backend or database.
- Do not implement Task 2.
- Keep the implementation simple and defensible for a live technical evaluation.

TESTS:

Create unit/component tests covering:

- valid display name
- invalid/empty display name
- empty phone is valid
- valid phone
- invalid phone
- empty website is valid
- valid http URL
- valid https URL
- example.com without scheme
- invalid URL
- bio within limit
- bio over limit
- submit disabled when invalid
- submit enabled when valid
- inline errors
- URL error clearing after correction
- valid fields retained when another field fails
- successful submission

Run the tests and fix actual failures.

After implementation, report:

1. Files changed
2. Validation rules
3. How each requirement is satisfied
4. Tests created
5. Test results
6. Any assumptions

Append this exact prompt to the existing root prompt.md.

Do not implement Task 2.

STOP after Task 1 and its tests are complete.


---

## Prompt 6 — Review Task 1 implementation

Task 1 is implemented. Review the current implementation against the exact
Profile Settings Form requirements from the challenge.

Check:

- display name validation
- optional phone
- phone country-code validation
- optional website
- HTTP/HTTPS website validation
- example.com rejection
- bio length limit
- inline errors
- accessible labels
- responsive UI
- submit disabled until valid
- valid fields retained after partial failure
- success banner
- URL error clearing
- unit/component test coverage

Identify any issues, unnecessary complexity, or missing requirements.

Do not implement Task 2 yet.

---

## Prompt 7 — Correct profile validation tests

Review and correct `tests/profileValidation.test.ts`.

Ensure the tests cover:

- valid display name
- invalid/empty display name
- empty phone is valid
- valid country-code phone
- invalid phone
- empty website is valid
- valid HTTP URL
- valid HTTPS URL
- example.com without scheme
- invalid non-HTTP(S) URL
- bio within the length limit
- bio over the length limit
- overall profile validity

Remove duplicate test content if present.

Keep the tests aligned with the existing implementation and challenge
requirements.

Do not implement Task 2.

---

## Prompt 8 — Correct ProfileForm component tests

Review and correct `tests/ProfileForm.test.tsx`.

Ensure the tests cover:

- submit disabled when invalid
- submit enabled when valid
- inline errors
- errors near the relevant fields
- invalid example.com URL
- URL error clears after correction
- valid field values remain when another field fails
- successful submission
- successful submission does not clear fields
- bio length limit
- optional phone and website fields

Keep the tests focused on user-visible behavior.

Do not implement Task 2.

---

## Prompt 9 — Final Task 1 verification

Perform a final verification of Task 1 only.

Check the implementation against every requirement in the original
Profile Settings Form challenge description.

Run:

npm run test:run

and:

npm run build

Report:

1. Test result
2. Production build result
3. Files changed
4. Requirements satisfied
5. Any remaining assumptions or limitations

Do not implement Task 2.

STOP after verification.

---

## Task 2 — Cache Stale Reads

### Prompt 10 — Implement cache key strategy

Create the Task 2 cache-key layer for the Cache Stale Reads challenge.

The cache key must include query parameters, especially userId, so different
users cannot share cached list results.

Normalize query parameter ordering so equivalent requests produce the same
cache key.

Keep the implementation in `src/cache/` and use TypeScript.

Do not modify Task 1.

---

### Prompt 11 — Implement cache client

Implement the Task 2 data-fetch/cache layer using mocked fetch in tests.

Requirements:

- GET cache hit/miss behavior
- cache hit/miss logging
- successful GET responses cached
- failed GET responses not cached
- POST mutation support
- mutation timestamp logging
- successful POST invalidates relevant user cache entries
- failed POST does not invalidate the cache
- GET after successful mutation must fetch fresh data
- different user IDs must never share cached results

Keep the implementation simple and defensible.

Do not implement unrelated features.

---

### Prompt 12 — Fix stale-read invalidation

The test for fresh data after a successful POST is failing because the mutation
endpoint can have a different pathname from the cached list endpoint.

For example:

POST /users/1?userId=101

while the cached list is:

GET /users?userId=101

Fix the cache invalidation logic so successful mutations invalidate cached
entries for the affected userId without requiring identical pathnames.

Do not weaken or modify the failing test just to make it pass.

Run the complete test suite after fixing the implementation.