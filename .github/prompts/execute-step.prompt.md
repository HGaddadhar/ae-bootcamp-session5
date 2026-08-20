---
description: "Execute instructions from the current GitHub Issue step"
agent: tdd-developer
tools: ['search', 'read', 'edit', 'execute', 'web', 'todo']
---

# Execute GitHub Issue Step

Execute the instructions from the current GitHub Issue step systematically.

## Issue Information

Issue number: ${input:issue-number:GitHub Issue number (leave blank to auto-detect Exercise issue)}

## Instructions

1. **Locate the exercise issue:**
   - If no issue number was provided, use `gh issue list --state open` to find the issue with "Exercise:" in the title
   - Get the full issue content with comments: `gh issue view <issue-number> --comments`

2. **Parse the step instructions:**
   - Find the latest step instructions in the issue comments
   - Identify each `:keyboard: Activity:` section that needs to be executed

3. **Execute activities systematically:**
   - Complete each activity in order
   - Follow the testing scope constraints from `.github/copilot-instructions.md`
   - **SCOPE BOUNDARY:** Do NOT create or run Playwright UI tests in this prompt
   - **HANDOFF RULE:** Use `/create-ui-tests` and `/run-ui-tests` for Playwright UI work (auto-switches to `test-engineer`)

4. **DO NOT commit or push changes** - that's the job of `/commit-and-push`

5. **Stop after completing activities and provide next commands:**
   - If the current step requires UI workflow: `/create-ui-tests` → `/run-ui-tests` → `/validate-step {step-number}`
   - If UI workflow is not required: `/validate-step {step-number}`
   - **IMPORTANT:** Never recommend `/validate-step` before required UI prompts

Follow the Development Principles and Testing Scope guidance from `.github/copilot-instructions.md`.
