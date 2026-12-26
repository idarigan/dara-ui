import { afterEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { Modal } from "./Modal";

// ============================================
// SETUP
// ============================================
afterEach(() => {
  cleanup();
  vi.useRealTimers();
});

// ============================================
// TESTS
// ============================================
describe("Modal", () => {
  it("keeps Shift+Tab inside right after opening", () => {
    vi.useFakeTimers();
    render(
      <Modal isOpen onClose={() => {}} title="Hello" confirmText="OK">
        Body
      </Modal>,
    );
    act(() => {
      vi.advanceTimersByTime(50);
    });
    expect(document.activeElement).toBe(screen.getByRole("dialog"));

    fireEvent.keyDown(screen.getByRole("dialog"), {
      key: "Tab",
      shiftKey: true,
    });
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "OK" }),
    );
  });

  it("names a bare modal from its title", () => {
    render(
      <Modal isOpen bare onClose={() => {}} title="Search">
        Body
      </Modal>,
    );
    expect(screen.getByRole("dialog", { name: "Search" })).toBeTruthy();
  });
});
