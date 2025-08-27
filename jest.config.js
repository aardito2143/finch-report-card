export default {
  transform: {
    '^.+\\.(ts|tsx)$': 'ts-jest',
  },
  extensionsToTreatAsEsm: ['.ts', '.tsx'],
  moduleNameMapper: {
    '^(\\.{1,2}/.*)\\.js$': '$1',
  },
  transformIgnorePatterns: [
    'node_modules/(?!(axios)/)'
  ],
  testEnvironment: 'jsdom',
  "type": "module",
  "jest": {
    "preset": "ts-jest/presets/js-with-ts-esm"
  }
};