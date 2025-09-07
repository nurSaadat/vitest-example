import "@testing-library/jest-dom/vitest"; // adds jest-dom matchers
import { afterEach } from "vitest";
import { cleanup } from "@testing-library/react";

// Clear the DOM after each test to avoid leakage
afterEach(() => {
  cleanup();
});
