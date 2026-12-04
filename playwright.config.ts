import { defineConfig, devices } from "@playwright/test";

/** Pruebas de humo. Uso: npm run build && npx playwright test */
export default defineConfig({
  testDir: "tests",
  timeout: 30_000,
  use: {
    baseURL: process.env.BASE_URL ?? "http://127.0.0.1:3000",
    launchOptions: process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {},
  },
  projects: [
    { name: "escritorio", use: { ...devices["Desktop Chrome"] } },
    { name: "movil", use: { ...devices["Pixel 7"] } },
  ],
  webServer: { command: "npm run start -- -p 3000", url: "http://127.0.0.1:3000", reuseExistingServer: true },
});
