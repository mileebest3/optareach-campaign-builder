/** @type {import('jest').Config} */
const nextJest = require('next/jest');
const createJestConfig = nextJest({
  dir: './',
});

module.exports = createJestConfig({
  // Additional options could be made here
  testEnvironment: 'jsdom',
});