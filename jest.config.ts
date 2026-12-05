import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  verbose: true,
  testEnvironment: "node",
  testMatch: ["**/tests/**/*.test.ts"],
};

export default config;
