import { defineConfig } from 'cypress'

export default defineConfig({
  viewportWidth: 1280,
  viewportHeight: 800,

  video: false,
  screenshotOnRunFailure: true,
  defaultCommandTimeout: 8000,

  fixturesFolder: 'src/tests/fixtures',

  e2e: {
    baseUrl: 'http://localhost:5173',

    specPattern: 'src/tests/e2e/**/*.cy.js',

    supportFile: 'src/tests/support/e2e.js'
  }
})