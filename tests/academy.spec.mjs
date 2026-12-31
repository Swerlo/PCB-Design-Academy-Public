import { test, expect } from "@playwright/test";

test("main learning flow, quiz, and local progress", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Elektroniği tasarla/i })).toBeVisible();

  await page.locator("aside button").filter({ hasText: "Dersler" }).click();
  await page.getByText("PCB tasarımına giriş", { exact: true }).click();
  const lesson = page.locator('article[id="selected-lesson"]');
  await expect(lesson).toBeVisible();
  await expect(lesson.getByRole("heading", { name: "Mini sınav" })).toBeVisible();
  await lesson.locator("button").filter({ hasText: /^A ·/ }).click();
  await expect(lesson.getByText(/Doğru cevap\. Konuyu kavradın\./)).toBeVisible();

  await page.getByRole("button", { name: /Dersi tamamlandı olarak işaretle/ }).click();
  await expect.poll(() => page.evaluate(() => JSON.parse(localStorage.getItem("pcb-academy-done") || "[]"))).toContain("01");
  await page.locator("aside button").filter({ hasText: "Genel Bakış" }).click();
  await expect(page.getByText("1/18", { exact: true })).toBeVisible();
});

test("labs, capstone, and searchable glossary open", async ({ page }) => {
  await page.goto("/");
  await page.locator("aside button").filter({ hasText: "Laboratuvar" }).click();
  await page.getByRole("button", { name: /LAB 01/ }).click();
  await expect(page.getByText("Uygulama adımları", { exact: true })).toBeVisible();

  await page.locator("aside button").filter({ hasText: "Bitirme Projesi" }).click();
  await expect(page.getByText(/Henüz KiCad şematiği/i)).toBeVisible();

  await page.locator("aside button").filter({ hasText: "Sözlük" }).click();
  const search = page.getByPlaceholder("Terim veya açıklama ara…");
  await search.fill("Return loss");
  await expect(page.getByText("Return loss", { exact: true })).toBeVisible();
  await search.fill("S11");
  await expect(page.getByText("S11", { exact: true })).toBeVisible();
});

test("mobile layout has no horizontal page overflow", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  await expect(page.locator("aside button").first()).toBeVisible();
  const dimensions = await page.evaluate(() => ({
    viewport: document.documentElement.clientWidth,
    document: document.documentElement.scrollWidth,
  }));
  expect(dimensions.document).toBeLessThanOrEqual(dimensions.viewport);
});

test("service worker registers and pre-caches the production app bundles", async ({ page }) => {
  await page.goto("/");
  await expect.poll(() => page.evaluate(async () => {
    const registration = await navigator.serviceWorker?.getRegistration();
    if (!registration?.active) return false;
    const cache = await caches.open("pcb-academy-v3");
    const keys = await cache.keys();
    return keys.some((request) => new URL(request.url).pathname.includes("/assets/"));
  })).toBe(true);
});
