const nxPreset = require('@nx/jest/preset').default;

module.exports = { 
  ...nxPreset,
  // Additional preset configurations
  testEnvironment: 'node',
  transform: {
    '^.+\\.[tj]s$': ['ts-jest', {
      tsconfig: '<rootDir>/tsconfig.spec.json',
      useESM: false,
    }],
  },
  moduleFileExtensions: ['ts', 'js', 'html'],
  // Default coverage configurations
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
  // Performance configurations
  maxWorkers: '50%',
  testTimeout: 10000,
  // Cache configurations
  cacheDirectory: '<rootDir>/.jest-cache',
};
