---
description: "Analyze changes, generate commit message, and push to feature branch"
tools: ['read', 'execute', 'todo']
---

# Commit and Push Changes

Analyze the current changes, generate a conventional commit message, and push to a feature branch.

## Branch Information

Branch name: ${input:branch-name:Feature branch name (REQUIRED)}

## Instructions

1. **Pre-commit validation:**
   - If the current step includes required UI workflow, verify that UI tests have passed
   - Either run `npm run test:ui --workspace=frontend` now, or confirm successful `/run-ui-tests` earlier in this chat

2. **Analyze changes:**
   - Run `git diff` to review all staged and unstaged changes
   - Identify the purpose and scope of the changes

3. **Generate commit message:**
   - Use conventional commit format from `.github/copilot-instructions.md` Git Workflow section
   - Format: `<type>: <description>`
   - Types: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`, etc.
   - Make the description clear and specific

4. **Create or switch to branch:**
   - If the branch doesn't exist: `git checkout -b ${input:branch-name}`
   - If the branch exists: `git checkout ${input:branch-name}`
   - **DO NOT commit to main or any other branch** - ONLY use the user-provided branch name

5. **Stage, commit, and push:**
   - Stage all changes: `git add .`
   - Commit with the generated message: `git commit -m "<message>"`
   - Push to the specified branch: `git push origin ${input:branch-name}`

6. **Report the result:**
   - Confirm the commit message used
   - Confirm the branch pushed to
   - Provide next steps if applicable
