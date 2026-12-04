import { test, expect } from "@playwright/test";

for (const path of ["/", "/cocina", "/experiencia", "/historia", "/visitanos"]) {
  test(`${path} carga sin errores, con un h1 y canonical`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(String(e)));
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(1);
    expect(errors).toEqual([]);
  });
}

test("la portada usa el video liviano según la pantalla y se puede pausar", async ({ page, isMobile }) => {
  await page.goto("/");
  const video = page.locator("video");
  await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.currentSrc)).toContain(isMobile ? "hero-quinuaq-movil.mp4" : "hero-quinuaq-1280.mp4");
  const toggle = page.locator(".hero-video-toggle");
  await toggle.click();
  await expect(toggle).toHaveAttribute("aria-pressed", "true");
  expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
});

test("datos estructurados de restaurante", async ({ page }) => {
  await page.goto("/");
  const json = await page.locator('script[type="application/ld+json"]').first().textContent();
  const data = JSON.parse(json ?? "{}");
  expect(data["@type"]).toBe("Restaurant");
  expect(data.address.addressLocality).toBe("Quinua");
});

test("la reserva por WhatsApp abre el número oficial", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('a[href*="wa.me/51946393256"]').first()).toBeAttached();
});
