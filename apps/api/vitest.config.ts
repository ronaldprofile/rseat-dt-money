import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    env: { DATABASE_URL: 'file:./test.sqlite' },
    globalSetup: ['tests/global-setup.ts'],
    fileParallelism: false,
  },
})
