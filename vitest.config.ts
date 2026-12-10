import { defineConfig } from 'vitest/config'
import { defineVitestConfig } from '@nuxt/test-utils/config'

export default defineConfig({
  test: {
    projects: [
      defineVitestConfig({
        test: {
          name: 'unit',
          environment: 'nuxt',
          include: ['tests/unit/**/*.test.ts'],
        },
      }),
      {
        test: {
          name: 'e2e',
          environment: 'node',
          include: ['tests/e2e/**/*.test.ts'],
        },
      },
    ],
  },
})
