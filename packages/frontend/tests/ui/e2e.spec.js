/**
 * Critical user journey tests for TODO application
 * Maximum 5 tests to validate core functionality
 */
const { test, expect } = require('@playwright/test');
const { TodoPage } = require('./pages/TodoPage');

test.describe('TODO Application - Critical Journeys', () => {
  let todoPage;

  test.beforeEach(async ({ page, request }) => {
    // Clean up database via API for reliable test isolation
    const response = await request.get('http://localhost:3001/api/todos');
    if (response.ok()) {
      const todos = await response.json();
      for (const todo of todos) {
        await request.delete(`http://localhost:3001/api/todos/${todo.id}`);
      }
    }
    
    // Initialize page object and load page
    todoPage = new TodoPage(page);
    await todoPage.goto();
  });

  test('Journey 1: Create a TODO and verify it appears', async ({ page }) => {
    const todoTitle = 'Buy groceries';

    await todoPage.addTodo(todoTitle);

    // Verify TODO appears in the list
    await expect(todoPage.getTodoByTitle(todoTitle)).toBeVisible();

    // Verify stats update correctly
    const incompleteCount = await todoPage.getIncompleteCount();
    expect(incompleteCount).toBeGreaterThan(0);
  });

  test('Journey 2: Toggle TODO completion state', async ({ page }) => {
    const todoTitle = 'Complete project';

    // Create a TODO first
    await todoPage.addTodo(todoTitle);

    // Verify initial incomplete count
    const initialIncomplete = await todoPage.getIncompleteCount();
    const initialCompleted = await todoPage.getCompletedCount();

    // Toggle to completed
    await todoPage.toggleTodo(todoTitle);

    // Verify TODO has strikethrough
    const isCompleted = await todoPage.isTodoCompleted(todoTitle);
    expect(isCompleted).toBe(true);

    // Verify stats updated
    const newIncomplete = await todoPage.getIncompleteCount();
    const newCompleted = await todoPage.getCompletedCount();
    expect(newIncomplete).toBe(initialIncomplete - 1);
    expect(newCompleted).toBe(initialCompleted + 1);
  });

  test('Journey 3: Delete a TODO', async ({ page }) => {
    const todoTitle = 'Task to delete';

    // Create a TODO first
    await todoPage.addTodo(todoTitle);

    // Verify it exists
    await expect(todoPage.getTodoByTitle(todoTitle)).toBeVisible();

    // Delete the TODO
    await todoPage.deleteTodo(todoTitle);

    // Verify TODO is removed
    await expect(todoPage.getTodoByTitle(todoTitle)).not.toBeVisible();
  });

  test('Journey 4: Display empty state when no TODOs exist', async ({ page }) => {
    // After API cleanup in beforeEach, should see empty state
    await todoPage.waitForEmptyState();
    await expect(todoPage.emptyStateMessage).toBeVisible();

    // Add a TODO
    await todoPage.addTodo('Test item');

    // Empty state should disappear
    await expect(todoPage.emptyStateMessage).not.toBeVisible();

    // Delete the TODO
    await todoPage.deleteTodo('Test item');

    // Empty state should reappear
    await todoPage.waitForEmptyState();
    await expect(todoPage.emptyStateMessage).toBeVisible();
  });

  test('Journey 5: Handle API errors gracefully', async ({ page }) => {
    // Intercept API calls and make them fail
    await page.route('**/api/todos', route => {
      route.abort('failed');
    });

    // Reload page to trigger error
    await todoPage.goto();

    // Verify error message is displayed
    await todoPage.waitForError();
    await expect(todoPage.errorMessage).toBeVisible();
  });
});
