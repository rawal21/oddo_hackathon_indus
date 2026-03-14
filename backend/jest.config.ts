import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",
  testEnvironment: "node",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/app/$1",
    "^@dto/(.*)$": "<rootDir>/app/common/dto/$1",
    "^@helpers/(.*)$": "<rootDir>/app/common/helper/$1",
    "^@services/(.*)$": "<rootDir>/app/common/service/$1",
    "^@middlewares/(.*)$": "<rootDir>/app/common/middleware/$1",
  },
  setupFiles: ["<rootDir>/tests/setup.ts"],
  verbose: true,
  forceExit: true,
  clearMocks: true,
  resetMocks: true,
  restoreMocks: true,
};

export default config;
