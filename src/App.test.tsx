import { describe, it, expect } from "vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import App from "./App";

describe("App component", () => {
  it("renders without crashing", () => {
    const { container } = render(<App />);
    expect(container).toBeTruthy();
  });
  it("displays the welcome message", () => {
    render(<App />);
    screen.debug();
    expect(screen.getByText("Vite + React")).toBeInTheDocument();
  });
});
