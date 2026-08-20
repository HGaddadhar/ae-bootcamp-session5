/**
 * Page Object Model for TODO application
 * Encapsulates UI interactions and selectors
 */
class TodoPage {
  constructor(page) {
    this.page = page;
    
    // Selectors
    this.todoInput = page.getByPlaceholder(/what needs to be done/i);
    this.addButton = page.getByRole('button', { name: /add/i });
    this.statsIncomplete = page.getByText(/items left/i);
    this.statsCompleted = page.getByText(/completed/i);
    this.emptyStateMessage = page.getByText(/no todos yet/i);
    this.errorMessage = page.getByText(/error loading todos/i);
  }

  /**
   * Navigate to the TODO application
   */
  async goto() {
    await this.page.goto('/');
  }

  /**
   * Add a new TODO item
   * @param {string} title - The TODO title
   */
  async addTodo(title) {
    await this.todoInput.fill(title);
    await this.addButton.click();
    // Wait for the input to be cleared (indicates success)
    await this.page.waitForTimeout(100);
  }

  /**
   * Get a TODO item by its title
   * @param {string} title - The TODO title
   */
  getTodoByTitle(title) {
    return this.page.getByText(title, { exact: true });
  }

  /**
   * Get checkbox for a TODO item
   * @param {string} title - The TODO title
   */
  getTodoCheckbox(title) {
    // Find the list item containing the title, then find the checkbox within it
    return this.page.locator(`li:has-text("${title}") input[type="checkbox"]`);
  }

  /**
   * Get delete button for a TODO item
   * @param {string} title - The TODO title
   */
  getTodoDeleteButton(title) {
    // Find the list item containing the title, then find the delete button within it
    return this.page.locator(`li:has-text("${title}") button[aria-label="delete"]`);
  }

  /**
   * Toggle a TODO's completion status
   * @param {string} title - The TODO title
   */
  async toggleTodo(title) {
    const checkbox = this.getTodoCheckbox(title);
    await checkbox.click();
    // Wait for UI to update
    await this.page.waitForTimeout(100);
  }

  /**
   * Delete a TODO item
   * @param {string} title - The TODO title
   */
  async deleteTodo(title) {
    const deleteButton = this.getTodoDeleteButton(title);
    await deleteButton.click();
    // Wait for deletion to complete
    await this.page.waitForTimeout(100);
  }

  /**
   * Get the incomplete count from stats
   */
  async getIncompleteCount() {
    const text = await this.statsIncomplete.textContent();
    const match = text.match(/(\d+)\s+items? left/i);
    return match ? parseInt(match[1]) : 0;
  }

  /**
   * Get the completed count from stats
   */
  async getCompletedCount() {
    const text = await this.statsCompleted.textContent();
    const match = text.match(/(\d+)\s+completed/i);
    return match ? parseInt(match[1]) : 0;
  }

  /**
   * Check if a TODO has strikethrough (is completed)
   * @param {string} title - The TODO title
   */
  async isTodoCompleted(title) {
    const todoText = this.page.locator(`li:has-text("${title}") p`);
    const textDecoration = await todoText.evaluate(el => 
      window.getComputedStyle(el).textDecoration
    );
    return textDecoration.includes('line-through');
  }

  /**
   * Wait for empty state to be visible
   */
  async waitForEmptyState() {
    await this.emptyStateMessage.waitFor({ state: 'visible' });
  }

  /**
   * Wait for error message to be visible
   */
  async waitForError() {
    await this.errorMessage.waitFor({ state: 'visible' });
  }
}

module.exports = { TodoPage };
