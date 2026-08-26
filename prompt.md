# AI Coding Challenge - Prompt Log

## 1. Initial Planning

Read the challenge guidelines and help me plan the project from scratch.

I need to complete both tasks within the given time. Keep the solution simple,
clean, testable, and easy to explain in a live technical evaluation.

First suggest the project structure, technology choices, implementation order,
testing approach, and Git/documentation plan. Do not implement anything yet.

---

## 2. Task 1 - Profile Settings Form

Implement Task 1 only: Profile Settings Form.

Requirements:
- Display name is required.
- Phone is optional but must use a country-code format when provided.
- Website is optional but must use http:// or https:// when provided.
- example.com without a scheme must fail.
- Bio must have a length limit.
- Show clear inline errors near the fields.
- Disable submit until the form is valid.
- Keep valid values when another field fails.
- Clear the URL error when the corrected URL is changed or blurred.
- Show a success message after valid submission.
- Keep the form responsive and accessible.

Use TypeScript and keep validation separate from the UI where practical.
Do not implement Task 2.

Add tests for the validation and important form behavior. Run the tests and
fix actual failures.

---

## 3. Task 1 - Test Fixes

Review the Task 1 tests and implementation.

Make sure the tests cover the required validation, inline errors, disabled
submit, successful submission, URL error clearing, and retaining valid values.

Fix implementation problems rather than weakening the tests.

---

## 4. Task 2 - Cache Stale Reads

Now implement Task 2 only.

Create a small TypeScript cache/data-fetch layer using mocked fetch.

The main bug is that cached GET responses can become stale or can be shared
between users because the cache key does not properly include query parameters.

Requirements:
- Cache keys must include the request path and query parameters.
- userId must be part of the cache scope.
- Query parameter ordering should be normalized.
- GET should support cache hits and misses.
- Successful GET responses should be cached.
- Failed GET responses should not be cached.
- Successful POST mutations should invalidate the affected user's cached data.
- Failed POST mutations must not invalidate existing cached data.
- Log cache hits, misses, and mutation timestamps.

Keep Task 1 unchanged and keep the implementation simple.

Add tests for the important cache behavior.

---

## 5. Task 2 - Fix Stale Data

The test for fresh data after a successful POST is failing.

The mutation URL can be different from the list URL.

For example:

POST /users/1?userId=101

GET /users?userId=101

Fix the invalidation logic so that a successful mutation invalidates the
affected user's cached list.

Do not weaken the failing test. Run the full test suite after the fix.

---

## 6. Error Handling

Review Task 2 for graceful error handling.

Handle network failures and failed HTTP responses for GET and POST.

Network errors should be logged and converted into meaningful errors.

A failed GET must not be cached.

A failed POST must not invalidate existing cached data.

Add tests for these cases and run the full test suite.

---

## 7. Cleanup

Review the cache implementation for unnecessary code.

We are using cache invalidation for freshness, so remove unused ETag storage
or partially implemented ETag logic.

Do not change working behavior or weaken tests.

Run the tests and production build after the cleanup.

---

## 8. Final Review

Review the complete project against the original challenge requirements.

Check:
- Task 1 functionality
- Task 2 functionality
- Error handling
- Test coverage
- Accessibility
- Responsive UI
- Clean separation of concerns
- No unnecessary dependencies
- README.md
- prompt.md
- .gitignore and environment-variable handling
- Production build

Only suggest changes that are actually needed for the challenge.

Run the complete test suite and production build after the final changes.