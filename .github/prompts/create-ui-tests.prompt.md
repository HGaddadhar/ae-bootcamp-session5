---
description: "Create UI tests for required critical user journeys"
agent: test-engineer
tools: ['search', 'read', 'edit', 'execute', 'todo']
---

# Create UI Tests

Create Playwright UI tests for required critical user journeys.

## Journey Information

Journeys to test: ${input:journeys:Critical user journeys to test (leave blank for default set: create, edit, toggle, delete, error states)}

## Instructions

1. **Determine journeys:**
   - If journeys are not provided, use the default set:
     * Create a TODO
     * Edit a TODO
     * Toggle TODO completion
     * Delete a TODO
     * Core error-state handling

2. **HARD LIMIT - Maximum 5 Playwright tests:**
   - Create a maximum of 5 Playwright tests for this run (target 3-5 total)
   - Include at least 1 error-path test within the 3-5 total
   - If more than 5 candidate scenarios exist, select the highest-risk 5 and list deferred scenarios
   - **Do not create more than 5 tests** - respect this constraint

3. **Generate or update UI tests:**
   - Use the project's Playwright test framework in `packages/frontend/tests/ui/`
   - Prefer stable selectors: accessibility-first (`getByRole`, `getByLabel`), then `data-testid`
   - Use state-based waits, not arbitrary timeouts
   - Apply Page Object Model (POM) best practices:
     * Place reusable UI interactions and selectors in page object classes or helpers
     * Keep test files focused on scenario intent and assertions
     * Avoid duplicating selectors and interaction flows across tests

4. **Before finishing:**
   - Verify the count of created/updated Playwright test cases (`test(...)` or `it(...)`)
   - If the count exceeds 5, reduce to the highest-priority 5
   - Do not claim "small scope" if the final authored count is greater than 5

5. **Report results:**
   - List files changed (test files and page objects)
   - Summarize scenarios covered
   - List any deferred scenarios (if >5 candidates existed)
   - Confirm the final test count is at or below the 5-test limit

Follow the UI Testing Practices from the `test-engineer` agent and `.github/copilot-instructions.md`.
