import { test, expect } from '@playwright/test';

test('Drag and Drop', async ({ page }) => {

    await page.goto('https://demoqa.com/droppable');

    // Source element
    const source = page.locator('#draggable');

    // Target element
    const target = page.locator('#droppable');

    // Perform drag and drop
    await source.dragTo(target);

    // Verify the result
    await expect(target).toContainText('Dropped!');

});