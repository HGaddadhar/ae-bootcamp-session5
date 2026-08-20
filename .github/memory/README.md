# Development Memory System

This directory provides a lightweight working memory system for recording discoveries, decisions, and reusable lessons while developing the TODO application. It keeps useful context available across sessions without placing every temporary thought in the always-loaded project instructions.

## Two Types of Memory

### Persistent Memory

`.github/copilot-instructions.md` contains the project's foundational principles, workflows, testing expectations, and tool conventions. It is persistent project guidance and should change only when those conventions or project-wide expectations change.

### Working Memory

`.github/memory/` contains development discoveries and patterns:

- `session-notes.md` stores completed session summaries and is committed as a historical record.
- `patterns-discovered.md` stores reusable code patterns and accumulated technical learnings and is committed.
- `scratch/working-notes.md` stores notes for the active session. The `scratch/` directory is ignored by Git, so active notes are ephemeral and are not committed.

## Directory Structure

```text
.github/
├── copilot-instructions.md
└── memory/
    ├── README.md
    ├── session-notes.md
    ├── patterns-discovered.md
    └── scratch/
        ├── .gitignore
        └── working-notes.md
```

## When to Use Each File

### During TDD

Use `scratch/working-notes.md` to capture the current task, failing test behavior, implementation hypothesis, and the result of each Red-Green-Refactor step. Record decisions that affect future work in `patterns-discovered.md` when they become broadly reusable. At the end of the session, summarize the completed work and durable findings in `session-notes.md`.

### During Linting and Code Quality Work

Use the scratch file to record recurring lint failures, the files affected, and the chosen fixes while the work is in progress. Promote a repeated or non-obvious convention, such as an import or formatting pattern, to `patterns-discovered.md`. Add the final outcome to `session-notes.md` after validation is complete.

### During Debugging

Use the scratch file for symptoms, reproduction steps, attempted fixes, evidence, and blockers. This prevents unfinished hypotheses from being mistaken for established guidance. Once the root cause and fix are confirmed, document the reusable lesson in `patterns-discovered.md` and summarize the session in `session-notes.md`.

## How AI Uses the Memory

Before making context-sensitive suggestions, AI should consult the relevant memory files:

1. Read `copilot-instructions.md` for foundational project rules and workflow expectations.
2. Read `scratch/working-notes.md` when continuing active work in the current session.
3. Read `patterns-discovered.md` for established local conventions and known implementation lessons.
4. Read `session-notes.md` when historical context may explain an existing decision or prior outcome.

AI should treat working notes as provisional, patterns as confirmed reusable guidance, and session notes as historical context. New advice should follow confirmed patterns unless the current code or tests provide evidence that a pattern no longer applies.

## End-of-Session Practice

Before ending a development session, update `session-notes.md` with a concise completed-session summary. Include the session name and date, what was accomplished, key findings and decisions, and outcomes. Promote only confirmed, reusable discoveries to `patterns-discovered.md`. Leave `scratch/working-notes.md` available for the next active session, but do not rely on it as a committed historical record.
