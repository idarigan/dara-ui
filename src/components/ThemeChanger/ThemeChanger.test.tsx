import { afterEach, describe, expect, it } from "vitest";
import { cleanup, renderHook } from "@testing-library/react";
import { ThemeProvider, useTheme } from "./ThemeChanger";
import type { ThemeInput } from "./ThemeChanger";

// ============================================
// SETUP
// ============================================
const show = (list: ThemeInput[], defaultTheme?: string) =>
  renderHook(() => useTheme(), {
    wrapper: ({ children }) => (
      <ThemeProvider themes={list} defaultTheme={defaultTheme}>
        {children}
      </ThemeProvider>
    ),
  }).result.current.themes;

afterEach(() => {
  cleanup();
  localStorage.clear();
});

// ============================================
// TESTS
// ============================================
describe("ThemeProvider themes", () => {
  it("accepts plain names", () => {
    const themes = show(["deep-ocean"]);
    expect(themes.at(-1)).toMatchObject({
      value: "deep-ocean",
      label: "Deep Ocean",
    });
  });

  it("keeps the label and icon of a built-in name", () => {
    const themes = show(["daylight"]);
    expect(themes).toHaveLength(3);
    expect(themes[1].label).toBe("Daylight");
    expect(themes[1].icon).toBeTruthy();
  });

  it("marks the base theme on the page", () => {
    show([{ value: "paper", base: "daylight" }], "paper");
    const root = document.documentElement;

    expect(root.getAttribute("data-theme")).toBe("paper");
    expect(root.getAttribute("data-theme-base")).toBe("daylight");
  });
});
