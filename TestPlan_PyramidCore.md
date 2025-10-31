# PyramidCore Application — Test Plan

## Executive Summary

This test plan covers end-to-end functional testing for the PyramidCore web application (the test code base under `d:\Playwright`). The goal is to provide comprehensive, repeatable Playwright test coverage for the core user journeys: authentication, navigation, module access (Dashboard, OrgChat, Tax Submission, Refer, Project Management, Timesheets, Help Desk), data-driven flows, and common edge/failure scenarios. Tests are written to be independent, data-driven where possible, and runnable in CI.

Assumptions:
- Start state for every scenario is a clean browser profile (no prior cookies/storage) unless the scenario specifically verifies persistence.
- Test accounts and test data exist in test data sources (Excel/CSV/JSON) referenced by the repository utilities.
- The application base URL and environment credentials are managed via `TestData.json` or environment variables.

Success criteria:
- All high-priority scenarios (login, critical navigation, and CRUD-like operations) pass on the test environment.
- Negative/validation scenarios reliably assert expected error messages or enforced constraints.
- Tests run headlessly in CI and exit cleanly (no interactive pauses or long-running servers).

## Application Overview

Key areas to test (observed from repository and page objects):
- Authentication: Login page with validation and different user roles/credentials.
- Landing / Home: Dashboard and left-navigation items.
- Modules: OrgChat, Tax Submission, Refer, Project Management, My Timesheet, Reject Timesheet, Team Timesheet.
- Help Desk: likely framed content and navigations (frames and popups handling).
- External/Window links: pages that open new windows or external domains.
- Data sources: test uses Excel, CSV, JSON utilities; tests must validate data-driven behavior.

## Test Scope and Out-of-scope

In-scope:
- Functional E2E flows for the modules listed above
- Positive (happy path) and negative tests for login and form validation
- Frame and new-window navigation handling
- Session persistence and reload behavior
- Data-driven scenarios using existing Excel/CSV/JSON utilities

Out-of-scope (for this plan):
- Deep performance/load testing (recommend separate performance plan)
- Full accessibility audit (recommend separate A11Y scans)
- Security pentesting beyond basic auth/permissions checks

## Test Environment and Configuration

- Environments: QA (primary), optionally staging or local dev.
- Playwright configuration: execute tests with a `testDir` pointing to project tests, reporter configured to not auto-serve HTML in CI (use `['html', { open: 'never' }]`).
- Browsers: Chromium (primary), Firefox and WebKit as cross-browser matrix for smoke/regression.
- Test Data: `TestData.json`, `TestData.csv`, Excel (used by ExcelUtil). Keep a dedicated test account set for automation.

## Test Data & Utilities

- Use existing utilities: `ExcelUtil`, `JsonUtil`, `CsvUtil`. Test plan assumes those utilities read known files in the repo.
- When creating new tests, prefer parameterized data via CSV/JSON/Excel tags so tests remain deterministic.

## Test Design Contracts (compact)

- Inputs: URL (env), user credentials, module-specific inputs (forms, selections).
- Outputs: page navigations, visible UI elements, persisted records, API responses (where applicable).
- Error modes: invalid inputs, empty inputs, network delays/timeouts, missing resources.

Edge cases to consider:
- Empty / missing credentials
- Incorrect credentials
- Slow network / delayed rendering (use guarded waits/timeouts)
- Multiple matching locators (use `.first()` or explicit locators)
- Frames and new-window timing races

## Test Scenarios

Note: Each scenario assumes a fresh browser context unless stated otherwise.

### 1. Login — Happy Path

Assumptions: valid test user exists. Starting state: blank browser.

Steps:
1. Navigate to `/loginpagePractise/` (or environment login URL from `TestData.json`).
2. Enter valid username and password from test data.
3. Click Sign In.
4. Wait for landing page or selector that indicates successful login (e.g., `.card-body a`).

Expected results:
- Navigation to the home/dashboard occurs.
- Left-panel items are visible and match expected list from test data.
- No error banner shown.

Success criteria: test passes if home page elements are present and left-panel matches expected list.

Failure condition: any login error message appears or home elements not found within timeout.

### 2. Login — Invalid Password (negative)

Assumptions: test account exists; wrong password used.

Steps:
1. Go to login page.
2. Enter valid username and invalid password.
3. Click Sign In.

Expected results:
- Visible error message: `"Incorrect username/password."` or similar.
- No navigation to dashboard.

Success criteria: error message present and user stays on login page.

Failure condition: user navigates to home or no error shown.

### 3. Login — Empty Credentials (validation)

Steps:
1. Go to login page.
2. Leave username and/or password empty.
3. Click Sign In.

Expected results:
- UI prevents submission or shows inline validation message.
- No navigation to home.

Success criteria: proper validation messages or disabled sign-in.

Failure condition: form accepts empty credentials and navigates.

### 4. Landing Page — Left Panel Items and Navigation

Assumptions: user is logged in (reuse login helper).

Steps:
1. Login via helper or precondition.
2. Wait for `.card-body a` elements.
3. Capture the left-panel items and compare to expected list.
4. Click each left-panel item and validate the target module loads (one or two representative checks per module).

Expected results:
- The left panel list matches expected data.
- Clicking each item loads the appropriate module content.

Success criteria: all primary modules reachable and content loads without uncaught errors.

Failure condition: missing or mismatched left-panel items or pages failing to load.

### 5. Module-Smoke Tests (for each module)

For modules: Dashboard, OrgChat, Tax Submission, Refer, Project Mgmt, My TimeSheet, Reject TimeSheet, Team TimeSheet.

Steps (generic):
1. Login.
2. Navigate to module via left panel or direct URL.
3. Perform a minimal interaction that proves the module is functioning (e.g., open a detail, submit a small form, verify presence of expected header or table).

Expected results:
- Module UI elements visible and function calls succeed.

Success criteria: module loads and basic user actions succeed.

Failure condition: module throws UI errors or critical interactions fail.

### 6. Help Desk — Frame and Interaction Tests

Assumptions: HelpDesk may use frames or nested content.

Steps:
1. Login and navigate to Help Desk.
2. Wait for frames to be available; switch to the appropriate frame.
3. Interact with form elements or links inside the frame; validate expected results.

Expected results:
- Frame loads and interactions succeed.

Success criteria: no cross-frame errors and content is accessible.

Failure condition: frames unreachable or interactions fail.

### 7. New Window / External Link Handling

Steps:
1. From login page or home, click link that opens a new window.
2. Wait for `context.waitForEvent('page')` and assert new page content.
3. Validate the external content or domain parsing logic (e.g., extracting domain from email displayed).

Expected results:
- New page opens; test asserts content in new window.

Success criteria: new page opens and expected content found.

Failure condition: no new page or selector not found.

### 8. Session Persistence (Reload/Back/Forward)

Steps:
1. Login.
2. Perform minimal action that establishes a session.
3. Reload the page and assert user stays logged in (or cookie/session behavior per app design).
4. Optionally close the page/context and open new one to validate persisted cookies/localStorage if applicable.

Expected results: session persistence behaves as designed (either persists or forces re-login).

Success criteria: behavior matches product expectation.

Failure condition: unexpected logout or session loss.

### 9. Data-Driven Sanity (Using Excel/CSV/JSON)

Steps:
1. Read data from `TestData.json` / Excel / CSV via the repo utilities.
2. Drive sign-in or module operations with multiple test rows.
3. Assert deterministic outcomes for each row.

Expected results:
- Tests consume data and each row validates expected behavior.

Success criteria: data-driven tests run reliably and fail only for real regressions.

### 10. Negative and Boundary Scenarios

Examples:
- Large input lengths on text fields
- Invalid file uploads (if applicable)
- Rapid repeated clicks on a button (debounce/rate limits)
- Network throttling (simulate via Playwright route or slow network)

Each test should assert expected validation or graceful failure.

### 11. Accessibility & UI Sanity (smoke)

- Basic checks: focus order, role attributes on interactive elements, ARIA attributes presence for key controls.
- Run with an a11y tool (axe) or Playwright's accessibility snapshot for spot checks.

## Test Execution Strategy & Prioritization

Priority categories:
- P0 (Critical): Login happy path, Left panel navigation, Dashboard load
- P1: Module smoke tests, Help Desk frame handling
- P2: Negative/validation tests, Session persistence
- P3: A11Y checks, Edge stress tests

Run types:
- Local developer runs: focused spec-level tests with `--headed` for debugging.
- CI runs: full test suite headless with retries configured for flaky tests; cross-browser matrix run nightly or on PRs depending on time budget.

## How to Run (examples)

From `d:\Playwright` project root:

Run whole suite (headless):

```powershell
npx playwright test
```

Run a single spec (headed Chromium):

```powershell
npx playwright test tests\BasicLoginTest1.spec.js --project=chromium --headed
```

Run tests with list reporter (no HTML server):

```powershell
npx playwright test --reporter=list
```

Recommended CI reporter (no server):
- In `playwright.config.js` set: `reporter: [['html', { open: 'never' }]]` or use `junit`/`list` for machine parsing.

## Test Artifacts and Reporting

- Traces and screenshots: retain on failure to assist debugging (`trace: 'retain-on-failure'`, `screenshot: 'only-on-failure'`).
- Reports: HTML artifacts saved but not auto-served in CI; use `npx playwright show-report` locally if needed.

## Test Maintenance Guidelines

- Keep tests small and focused; prefer single assertion per test when practical.
- Use page objects (existing `PageObject` directory) and shared fixtures for login/navigation helper functions.
- Avoid `page.pause()` and interactive debug statements in committed tests.
- Prefer data-driven tests via CSV/JSON/Excel utilities already in the repo.

## Traceability Matrix (high-level)

- Login tests -> `tests/BasicLoginTest*.spec.js`
- Landing/LeftPanel -> `tests/BasicLoginTest1.spec.js`, `PageObject/HomePage.js`
- Help Desk -> `PageObject/HelpDesk.js` and `tests/*HelpDesk*` (create if missing)
- Module smoke tests -> create targeted specs under `tests/modules/`

## Test Cases to Implement First (minimal set)

1. Login_HappyPath
2. Login_InvalidPassword
3. Login_EmptyCredentials
4. Landing_LeftPanelList
5. Dashboard_Smoke
6. HelpDesk_FrameInteraction
7. NewWindow_LinkHandling
8. Session_Persistence_Reload
9. DataDriven_Login (CSV/Excel)
10. LeftPanel_Navigation_AllModules (smoke)

Each of the above should be added as a Playwright spec (one scenario per file or grouped logically) and use shared fixtures for login.

## Next Steps (recommended)

1. Commit this plan to repo: `d:\Playwright\TestPlan_PyramidCore.md` (this file).
2. Implement the first 3–5 Playwright specs (login and landing checks) using existing PageObjects.
3. Remove interactive pauses and ensure config reporter is `open: 'never'`.
4. Add CI job that runs `npx playwright test --reporter=junit` and archives artifacts.

---

Saved file: `d:\Playwright\TestPlan_PyramidCore.md`

If you want, I can now:
- Generate Playwright skeleton specs from the prioritized "Test Cases to Implement First" and place them under `d:\Playwright\tests\` using the existing page objects; or
- Search the repo for all `page.pause()` calls and prepare a patch to comment them out before CI runs.

Tell me which follow-up you'd like and I will proceed.