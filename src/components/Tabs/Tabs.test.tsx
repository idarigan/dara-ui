import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Tabs } from "./Tabs";

// ============================================
// SETUP
// ============================================
const items = [
  { label: "One", content: "First" },
  { label: "Two", content: "Second", disabled: true },
  { label: "Three", content: "Third" },
];

const tab = (name: string) => screen.getByRole("tab", { name });

const press = (name: string, key: string) =>
  fireEvent.keyDown(tab(name), { key });

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("dir");
});

// ============================================
// TESTS
// ============================================
describe("Tabs keyboard", () => {
  it("moves with arrows and skips disabled tabs", () => {
    render(<Tabs items={items} />);
    press("One", "ArrowRight");

    expect(document.activeElement).toBe(tab("Three"));
    expect(screen.getByRole("tabpanel").textContent).toBe("Third");
  });

  it("jumps with Home and End", () => {
    render(<Tabs items={items} />);
    press("One", "End");
    expect(document.activeElement).toBe(tab("Three"));

    press("Three", "Home");
    expect(document.activeElement).toBe(tab("One"));
  });

  it("reverses the arrows in RTL", () => {
    document.documentElement.dir = "rtl";
    render(<Tabs items={items} />);
    press("One", "ArrowLeft");

    expect(document.activeElement).toBe(tab("Three"));
  });
});
