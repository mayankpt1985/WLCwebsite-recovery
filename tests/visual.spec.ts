import { test, expect } from '@playwright/test';

test.describe('Visual Regression "Lock-In"', () => {

    test.beforeEach(async ({ page }) => {
        await page.goto('/');
        // Wait for Lenis/GSAP to initialize
        await page.waitForTimeout(1000);
    });

    test('Full Page Snapshot', async ({ page }) => {
        // Scroll to bottom to trigger any lazy loading or scroll-based animations
        await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
        await page.waitForTimeout(2000);
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.waitForTimeout(1000);

        await expect(page).toHaveScreenshot('full-page.png', { fullPage: true, timeout: 10000 });
    });

    test('Hero Section Snapshot', async ({ page }) => {
        const hero = page.locator('section').first(); // Assuming Hero is first section
        await expect(hero).toBeVisible();
        await page.waitForTimeout(1000); // Wait for parallax/video load
        await expect(page).toHaveScreenshot('hero-section.png', { clip: { x: 0, y: 0, width: 1280, height: 800 } });
    });

    // We need specific selectors or accurate scrolling for other sections.
    // Given the structure, we can try to snap by text content or specific classes if IDs aren't set.

    test('Why WLC (360) Section', async ({ page }) => {
        const section = page.locator('section').filter({ hasText: 'Why Women Leadership Circle?' }).first();
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(1000); // Wait for reveal
        await expect(section).toHaveScreenshot('why-wlc-section.png');
    });

    test('Founder Section', async ({ page }) => {
        const section = page.locator('section').filter({ hasText: 'Meet the Founder' }).first();
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(1000);
        await expect(section).toHaveScreenshot('founder-section.png');
    });

    test('Founding Team Section', async ({ page }) => {
        const section = page.locator('section').filter({ hasText: 'WLC Founding Team' }).first();
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(1000);
        await expect(section).toHaveScreenshot('team-section.png');
    });

    test('Endeavors Section', async ({ page }) => {
        const section = page.locator('section').filter({ hasText: 'Our Endeavors' }).first();
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(1000);
        await expect(section).toHaveScreenshot('endeavors-section.png');
    });

    test('Member Experience Section', async ({ page }) => {
        const section = page.locator('section').filter({ hasText: 'Where Women Leaders Turn' }).first();
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(2000); // Wait for horizontal slider init
        await expect(section).toHaveScreenshot('member-experience-section.png');
    });

    test('Circle Episode Section', async ({ page }) => {
        const section = page.locator('section').filter({ hasText: 'The Circle Episode' }).first();
        await section.scrollIntoViewIfNeeded();
        await page.waitForTimeout(1000);
        await expect(section).toHaveScreenshot('circle-episode-section.png');
    });

    test('Mobile Menu', async ({ page }) => {
        await page.setViewportSize({ width: 375, height: 812 }); // iPhone X view
        const menuBtn = page.locator('button.md\\:hidden'); // Tailwind md:hidden
        await menuBtn.click();
        await page.waitForTimeout(1000); // Wait for transition
        await expect(page).toHaveScreenshot('mobile-menu-overlay.png');
    });

});
