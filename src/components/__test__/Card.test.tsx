import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Card from "../Card";

describe("Card component", () => {
  it("shows some text", () => {
    render(<Card title="Test Card" content="This is a test card." />);
    expect(screen.getByText("This is a test card.")).toBeInTheDocument();
  });
});
