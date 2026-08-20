---
description: "Run UI tests and summarize failures"
agent: test-engineer
tools: ['read', 'execute', 'todo']
---

# Run UI Tests

Execute Playwright UI tests and summarize the results with failure classification.

## Instructions

1. **REQUIRED first step - Install Playwright dependencies:**
   - Run `npm run test:ui:install --workspace=frontend`
   - This step is mandatory and must be performed after container rebuild
   - In Ubuntu/Linux environments, `test:ui:install` performs `playwright install --with-deps chromium`
   - `test:ui:install` now includes automatic bounded Ubuntu repo remediation for the common Yarn key issue, plus one retry
   - **DO NOT perform ad-hoc package hunting or broad OS troubleshooting** beyond that automated remediation
   - **If install still fails:**
     * Stop immediately and report an environment blocker
     * Include the failing command and key error lines
     * Do not continue to run Playwright tests after a failed dependency install

2. **Ensure application is running:**
   - Verify that both backend and frontend servers are running
   - If not running, start them from the repository root: `npm start`
   - Wait for both servers to be ready before proceeding

3. **Run UI tests:**
   - Execute the UI test suite using the project command: `npm run test:ui --workspace=frontend`
   - Let the tests complete fully

4. **Summarize results:**
   - Report the total number of tests run
   - Report pass/fail counts
   - List each failing test by name

5. **Classify failures:**
   - For each failing test, provide the most likely root cause category:
     * **Application code:** The test is valid, environment is ready, and the application produces wrong behavior
     * **Test code:** The expectation, selector, fixture, mock, setup, or synchronization is incorrect or stale
     * **Environment:** Dependencies, browser installation, server availability, or configuration prevent a meaningful run
   - Include evidence supporting the classification (error messages, screenshots, logs)

6. **Provide next steps:**
   - For application code failures: Recommend fixing the application behavior
   - For test code failures: Recommend updating the test
   - For environment failures: Recommend addressing the environment issue
   - If all tests pass: Confirm successful validation and recommend `/validate-step` or `/commit-and-push`

Follow the Failure Classification guidance from the `test-engineer` agent.
