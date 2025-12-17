const nextJest = require('next/jest')

const createJestConfig = nextJest({
  // Provide the path to your Next.js app to load next.config.js and .env files in your test environment
  dir: './',
})

// Add any custom config to be passed to Jest
const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: {
    '^@/components/(.*)$': '<rootDir>/src/components/$1',
    '^@/app/(.*)$': '<rootDir>/src/app/$1',
    '^@/actions/(.*)$': '<rootDir>/src/actions/$1',
    '^@/models/(.*)$': '<rootDir>/src/models/$1',
    '^@/lib/db$': '<rootDir>/__mocks__/db.js',
    '^@/lib/authOptions$': '<rootDir>/__mocks__/authOptions.js',
    '^mongoose$': '<rootDir>/__mocks__/mongoose.js',
    'next-auth/react': '<rootDir>/__mocks__/next-auth-react.js',
  },
  transformIgnorePatterns: [],
}

// createJestConfig is exported this way to ensure that next/jest can load the Next.js config which is async
module.exports = createJestConfig(customJestConfig)
