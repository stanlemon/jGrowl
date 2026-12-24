import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig, devices } from '@playwright/test';

// macOS can block the test copy of Firefox from the data folder of the real Firefox app.
// Firefox then stops with "Could not find profile folder". A separate home folder avoids this.
// Only macOS reads CFFIXED_USER_HOME, and the folder must exist before Firefox starts.
const firefoxHome = fileURLToPath(new URL('./.cache/firefox-home', import.meta.url));
mkdirSync(firefoxHome, { recursive: true });

export default defineConfig({
  testDir: './tests/browser',
  fullyParallel: true,
  forbidOnly: true,
  retries: 0,
  reporter: 'list',
  use: { trace: 'retain-on-failure' },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
        launchOptions: { env: { ...process.env, CFFIXED_USER_HOME: firefoxHome } },
      },
    },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
