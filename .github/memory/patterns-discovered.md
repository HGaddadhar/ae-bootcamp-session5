# Patterns Discovered

This file contains confirmed, reusable code patterns and accumulated technical learnings. Add a pattern only after its behavior has been verified through tests, code inspection, or a successful debugging result.

## Pattern Template

### [Pattern Name]

**Context:** [Where this pattern applies]

**Problem:** [Problem or failure mode it addresses]

**Solution:** [Recommended approach]

**Example:**

```js
// Add a focused example here.
```

**Related Files:**

- [path/to/related-file]

## Example Pattern

### Service Initialization: Empty Array Instead of Null

**Context:** A service stores a collection of TODO records before any records have been created.

**Problem:** Initializing the collection as `null` forces every consumer to add null checks and can cause runtime errors when code expects array methods such as `map`, `filter`, or `length`.

**Solution:** Initialize collection state as an empty array. An empty collection represents the valid state of having no records and keeps the service API consistent for callers.

**Example:**

```js
class TodoService {
  constructor() {
    this.todos = [];
  }
}
```

**Related Files:**

- `packages/backend/src/app.js`
- `packages/backend/__tests__/app.test.js`
