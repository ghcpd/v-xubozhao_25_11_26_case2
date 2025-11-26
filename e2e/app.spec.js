import { test, expect } from '@playwright/test';

test('basic todo flow with priorities, filtering, and editing', async ({ page }) => {
  await page.goto('/');

  const input = page.getByTestId('add-todo-input');
  const prioritySelect = page.getByTestId('priority-select');
  const addButton = page.getByTestId('add-todo-button');

  await input.fill('E2E write docs');
  await prioritySelect.selectOption('high');
  await addButton.click();

  await input.fill('E2E review code');
  await prioritySelect.selectOption('low');
  await addButton.click();

  await expect(page.getByTestId('stats-total')).toHaveText('2');
  await expect(page.getByTestId('stats-active')).toHaveText('2');

  // Highest priority first
  const items = page.getByTestId('todo-item');
  await expect(items.nth(0).getByTestId('todo-text')).toHaveText('E2E write docs');

  // Complete the first todo
  await page.getByRole('checkbox', { name: /e2e write docs/i }).click();
  await expect(page.getByTestId('stats-completed')).toHaveText('1');
  await expect(page.getByTestId('stats-progress-label')).toHaveText('50%');

  // Filter completed
  await page.getByTestId('filter-completed').click();
  await expect(page.getByTestId('todo-item')).toHaveCount(1);
  await expect(page.getByTestId('todo-text')).toHaveText('E2E write docs');

  // Search
  await page.getByTestId('filter-all').click();
  await page.getByTestId('todo-search-input').fill('review');
  await expect(page.getByTestId('todo-item')).toHaveCount(1);
  await expect(page.getByTestId('todo-text')).toHaveText('E2E review code');

  // Edit the remaining todo
  await page.getByTestId('todo-text').dblclick();
  const editInput = page.getByDisplayValue('E2E review code');
  await editInput.fill('E2E updated');
  const editPriority = page.getByLabelText(/change priority/i);
  await editPriority.selectOption('medium');
  await page.getByText(/save/i).click();
  await expect(page.getByTestId('todo-text')).toHaveText('E2E updated');
  await expect(page.getByTestId('todo-priority-badge')).toHaveText('medium');
});
