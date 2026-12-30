
const { defineConfig, devices } = require('@playwright/test');
require('dotenv').config();

module.exports = defineConfig({
  testDir: './tests',
  globalSetup: './tests/global-setup.js',
  globalTeardown: './tests/global-teardown.js',
  fullyParallel: true,
  workers: 1,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { open: 'never' }]],

  use: {
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'off'
  },

  projects: [
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js'
    },
    {
      name: 'chromium',
      testMatch: '**/ui/**/*.spec.js',
      testIgnore: '**/*-inspection.spec.js',
      use: { ...devices['Desktop Chrome'] }
    },
    {
      name: 'firefox',
      testMatch: '**/ui/**/*.spec.js',
      testIgnore: '**/*-inspection.spec.js',
      use: { ...devices['Desktop Firefox'] }
    },
    {
      name: 'webkit',
      testMatch: '**/ui/**/*.spec.js',
      testIgnore: '**/*-inspection.spec.js',
      use: { ...devices['Desktop Safari'] }
    }
  ]
});
