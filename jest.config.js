/** Configuração do Jest (equivalente ao resultado do `npx create-jest`) */
module.exports = {
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.js"],
  collectCoverage: true,
  coverageDirectory: "coverage",
  coverageProvider: "v8",
};
