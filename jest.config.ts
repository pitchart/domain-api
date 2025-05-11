import type { Config } from "jest";

const config: Config = {
  roots: ["<rootDir>/test"],
  collectCoverageFrom: ["<rootDir>/src/**/*.ts"],
  coverageDirectory: "coverage",
  coverageProvider: "v8",
  testEnvironment: "node",
  transform: {
    ".+\\.ts$": "ts-jest"
  },
  moduleNameMapper: {
    "@game-of-techs/(.*)": "<rootDir>/src/$1",
  },
  workerThreads: true,
  randomize: true,
};

export default config;
