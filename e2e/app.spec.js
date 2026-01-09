import { test, expect } from '@playwright/test';

test.describe('Todo App E2E Tests', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    // Clear localStorage before each test
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('should display app title and header', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Todo Application' })).toBeVisible();
    await expect(page.getByText('Manage your tasks efficiently')).toBeVisible();
  });

  test('should show empty state initially', async ({ page }) => {
    await expect(page.getByText('No todos yet!')).toBeVisible();
    await expect(page.getByText('Start by adding your first task above.')).toBeVisible();
  });

  test('should add a new todo', async ({ page }) => {
    const input = page.getByPlaceholder('Add a new todo...');
    await input.fill('Buy groceries');
    await page.getByRole('button', { name: /add todo/i }).click();

    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(input).toHaveValue('');
  });

  test('should not add empty todo', async ({ page }) => {
    const addButton = page.getByRole('button', { name: /add todo/i });
    await expect(addButton).toBeDisabled();
  });

  test('should validate minimum todo length', async ({ page }) => {
    const input = page.getByPlaceholder('Add a new todo...');
    await input.fill('Ab');
    await page.getByRole('button', { name: /add todo/i }).click();

    await expect(page.getByText('Todo must be at least 3 characters')).toBeVisible();
  });

  test('should toggle todo completion', async ({ page }) => {
    // Add a todo
    await page.getByPlaceholder('Add a new todo...').fill('Complete this task');
    await page.getByRole('button', { name: /add todo/i }).click();

    // Toggle completion
    const checkbox = page.getByRole('checkbox').first();
    await checkbox.check();

    await expect(checkbox).toBeChecked();
    await expect(page.locator('.todo-item.completed')).toBeVisible();
  });

  test('should delete a todo', async ({ page }) => {
    // Add a todo
    await page.getByPlaceholder('Add a new todo...').fill('Delete me');
    await page.getByRole('button', { name: /add todo/i }).click();

    // Delete it
    await page.getByRole('button', { name: /delete todo: delete me/i }).click();

    await expect(page.getByText('Delete me')).not.toBeVisible();
    await expect(page.getByText('No todos yet!')).toBeVisible();
  });

  test('should edit a todo', async ({ page }) => {
    // Add a todo
    await page.getByPlaceholder('Add a new todo...').fill('Original text');
    await page.getByRole('button', { name: /add todo/i }).click();

    // Edit it
    await page.getByRole('button', { name: /edit todo: original text/i }).click();
    const editInput = page.getByRole('textbox', { name: /edit todo text/i });
    await editInput.fill('Updated text');
    await editInput.press('Enter');

    await expect(page.getByText('Updated text')).toBeVisible();
    await expect(page.getByText('Original text')).not.toBeVisible();
  });

  test('should filter todos', async ({ page }) => {
    // Add multiple todos
    await page.getByPlaceholder('Add a new todo...').fill('Active task');
    await page.getByRole('button', { name: /add todo/i }).click();
    
    await page.getByPlaceholder('Add a new todo...').fill('Completed task');
    await page.getByRole('button', { name: /add todo/i }).click();

    // Complete one task
    const checkboxes = page.getByRole('checkbox');
    await checkboxes.nth(1).check();

    // Filter to active
    await page.getByRole('button', { name: /show active todos/i }).click();
    await expect(page.getByText('Active task')).toBeVisible();
    await expect(page.getByText('Completed task')).not.toBeVisible();

    // Filter to completed
    await page.getByRole('button', { name: /show completed todos/i }).click();
    await expect(page.getByText('Active task')).not.toBeVisible();
    await expect(page.getByText('Completed task')).toBeVisible();

    // Filter to all
    await page.getByRole('button', { name: /show all todos/i }).click();
    await expect(page.getByText('Active task')).toBeVisible();
    await expect(page.getByText('Completed task')).toBeVisible();
  });

  test('should clear completed todos', async ({ page }) => {
    // Add and complete todos
    await page.getByPlaceholder('Add a new todo...').fill('Task 1');
    await page.getByRole('button', { name: /add todo/i }).click();
    
    await page.getByPlaceholder('Add a new todo...').fill('Task 2');
    await page.getByRole('button', { name: /add todo/i }).click();

    await page.getByRole('checkbox').first().check();

    // Clear completed
    await page.getByRole('button', { name: /clear .* completed/i }).click();

    await expect(page.getByText('Task 1')).not.toBeVisible();
    await expect(page.getByText('Task 2')).toBeVisible();
  });

  test('should display correct statistics', async ({ page }) => {
    // Add todos
    await page.getByPlaceholder('Add a new todo...').fill('Task 1');
    await page.getByRole('button', { name: /add todo/i }).click();
    
    await page.getByPlaceholder('Add a new todo...').fill('Task 2');
    await page.getByRole('button', { name: /add todo/i }).click();

    // Check stats
    await expect(page.getByText('2', { exact: true }).first()).toBeVisible(); // Total
    await expect(page.getByLabelText('2 active todos')).toBeVisible();

    // Complete one
    await page.getByRole('checkbox').first().check();
    
    await expect(page.getByLabelText('1 active todos')).toBeVisible();
    await expect(page.getByLabelText('1 completed todos')).toBeVisible();
  });

  test('should show progress bar', async ({ page }) => {
    await page.getByPlaceholder('Add a new todo...').fill('Task 1');
    await page.getByRole('button', { name: /add todo/i }).click();

    await expect(page.getByRole('progressbar')).toBeVisible();
    await expect(page.getByText('0%')).toBeVisible();

    await page.getByRole('checkbox').check();
    await expect(page.getByText('100%')).toBeVisible();
  });

  test('should persist todos in localStorage', async ({ page }) => {
    // Add a todo
    await page.getByPlaceholder('Add a new todo...').fill('Persistent task');
    await page.getByRole('button', { name: /add todo/i }).click();

    // Reload page
    await page.reload();

    // Todo should still be there
    await expect(page.getByText('Persistent task')).toBeVisible();
  });

  test('should show character counter', async ({ page }) => {
    const input = page.getByPlaceholder('Add a new todo...');
    
    await expect(page.getByText('200')).toBeVisible();
    
    await input.fill('Test');
    await expect(page.getByText('196')).toBeVisible();
  });

  test('should handle keyboard navigation', async ({ page }) => {
    // Add a todo
    await page.getByPlaceholder('Add a new todo...').fill('Keyboard test');
    await page.keyboard.press('Enter');

    await expect(page.getByText('Keyboard test')).toBeVisible();

    // Edit with keyboard
    await page.getByRole('button', { name: /edit todo: keyboard test/i }).click();
    const editInput = page.getByRole('textbox', { name: /edit todo text/i });
    await editInput.fill('Keyboard updated');
    await editInput.press('Enter');

    await expect(page.getByText('Keyboard updated')).toBeVisible();
  });

  test('should cancel edit with Escape key', async ({ page }) => {
    await page.getByPlaceholder('Add a new todo...').fill('Original');
    await page.getByRole('button', { name: /add todo/i }).click();

    await page.getByRole('button', { name: /edit todo: original/i }).click();
    const editInput = page.getByRole('textbox', { name: /edit todo text/i });
    await editInput.fill('Changed');
    await editInput.press('Escape');

    await expect(page.getByText('Original')).toBeVisible();
  });

  test('should be responsive on mobile viewport', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    await expect(page.getByRole('heading', { name: 'Todo Application' })).toBeVisible();
    await expect(page.getByPlaceholder('Add a new todo...')).toBeVisible();
    
    // Add a todo on mobile
    await page.getByPlaceholder('Add a new todo...').fill('Mobile todo');
    await page.getByRole('button', { name: /add todo/i }).click();
    
    await expect(page.getByText('Mobile todo')).toBeVisible();
  });

  test('should handle multiple rapid additions', async ({ page }) => {
    const tasks = ['Task 1', 'Task 2', 'Task 3', 'Task 4', 'Task 5'];
    
    for (const task of tasks) {
      await page.getByPlaceholder('Add a new todo...').fill(task);
      await page.getByRole('button', { name: /add todo/i }).click();
    }

    for (const task of tasks) {
      await expect(page.getByText(task)).toBeVisible();
    }

    await expect(page.getByLabelText('5 total todos')).toBeVisible();
  });
});
