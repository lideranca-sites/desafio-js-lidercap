module.exports = {
  // Global test configurations for the workspace
  projects: {
    // Default configurations for all projects
    default: {
      displayName: 'default',
      testEnvironment: 'node',
      transform: {
        '^.+\\.[tj]s$': ['ts-jest', {
          tsconfig: '<rootDir>/tsconfig.spec.json',
          useESM: false,
        }],
      },
      moduleFileExtensions: ['ts', 'js', 'html'],
      collectCoverageFrom: [
        '**/*.{ts,tsx}',
        '!**/*.d.ts',
        '!**/node_modules/**',
        '!**/dist/**',
        '!**/coverage/**',
        '!**/*.config.{js,ts}',
        '!**/jest.config.{js,ts}',
        '!**/jest.preset.{js,ts}',
        '!**/jest.setup.{js,ts}',
      ],
      coverageThreshold: {
        global: {
          branches: 80,
          functions: 80,
          lines: 80,
          statements: 80,
        },
      },
      testMatch: [
        '<rootDir>/src/**/__tests__/**/*.{ts,tsx}',
        '<rootDir>/src/**/*.{spec,test}.{ts,tsx}',
        '<rootDir>/tests/**/*.{spec,test}.{ts,tsx}',
      ],
      setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
    },
  },
  // Global configurations
  collectCoverageFrom: [
    '**/*.{ts,tsx}',
    '!**/*.d.ts',
    '!**/node_modules/**',
    '!**/dist/**',
    '!**/coverage/**',
    '!**/*.config.{js,ts}',
    '!**/jest.config.{js,ts}',
    '!**/jest.preset.{js,ts}',
    '!**/jest.setup.{js,ts}',
  ],
  coverageReporters: ['text', 'lcov', 'html'],
  coverageThreshold: {
    global: {
      branches: 80,
      functions: 80,
      lines: 80,
      statements: 80,
    },
  },
  maxWorkers: '50%',
  testTimeout: 10000,
  testEnvironment: 'node',
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
};
