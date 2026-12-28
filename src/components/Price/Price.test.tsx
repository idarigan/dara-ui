import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Price } from "./Price";

// ============================================
// PRICE
// ============================================

afterEach(cleanup);

describe("Price", () => {
  it("puts the symbol before the amount", () => {
    const { container } = render(<Price value={49.9} />);
    expect(container.textContent).toBe("$49.90");
  });

  it("groups a Toman amount and names its icon", () => {
    const { container } = render(<Price value={4999000} currency="toman" />);
    expect(container.textContent).toBe("4,999,000");
    expect(screen.getByRole("img", { name: "Toman" })).toBeDefined();
  });
});
