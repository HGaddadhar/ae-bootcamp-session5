---
description: "Validate that all success criteria for the current step are met"
agent: code-reviewer
tools: ['search', 'read', 'execute', 'web', 'todo']
---

# Validate Step Completion

Validate that all success criteria for the specified step have been met.

## Step Information

Step number: ${input:step-number:Step number to validate (e.g., "5-0", "5-1") - REQUIRED}

## Instructions

1. **Locate the exercise issue:**
   - Use `gh issue list --state open` to find the issue with "Exercise:" in the title
   - Get the full issue content with comments: `gh issue view <issue-number> --comments`

2. **Find the step:**
   - Search through the issue to locate "# Step ${input:step-number}:"
   - Extract the complete step content including the "Success Criteria" section

3. **Check each criterion:**
   - Read each success criterion from the step
   - Verify the criterion against the current workspace state:
     * Check for required files and their content
     * Verify test execution results if applicable
     * Confirm configuration changes if applicable
     * Validate code structure and patterns if applicable

4. **Report completion status:**
   - List each criterion with its completion status (✅ Complete or ❌ Incomplete)
   - For incomplete items, provide specific guidance on what's missing
   - For complete items, briefly confirm the evidence

5. **Provide next steps:**
   - If all criteria are met, recommend `/commit-and-push` with an appropriate branch name
   - If criteria are incomplete, list the specific actions needed
   - Reference the Git Workflow section in `.github/copilot-instructions.md` for commit conventions
