import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import Home from "./page";

describe("Home page", () => {
  it("shows the main headline", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Your team, perfectly organized." }),
    ).toBeInTheDocument();
  });

  it("shows the price, the minimum and a worked example", () => {
    render(<Home />);
    expect(screen.getByText("$1.99")).toBeInTheDocument();
    expect(screen.getByText("Minimum $10 per business a month.")).toBeInTheDocument();
    // 8 × $1.99 = $15.92; 5 × $1.99 = $9.95, so the $10 minimum applies.
    expect(screen.getByText("$15.92")).toBeInTheDocument();
    expect(screen.getAllByText("$10").length).toBeGreaterThan(0);
    expect(screen.getByRole("link", { name: "Start your free trial" })).toHaveAttribute("href", "/signup");
  });
});
