import { afterEach, describe, expect, it, vi } from "vitest";
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
} from "@testing-library/react";
import { AnnouncementBanner } from "./AnnouncementBanner";

// ============================================
// SETUP
// ============================================
const show = () =>
  render(<AnnouncementBanner id="a" title="Hello" welcomeModal />);

const wait = () =>
  act(() => {
    vi.advanceTimersByTime(1000);
  });

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.useRealTimers();
});

// ============================================
// TESTS
// ============================================
describe("AnnouncementBanner", () => {
  it("reserves space only when fixed", () => {
    const offset = () =>
      document.documentElement.style.getPropertyValue("--dara-banner-offset");

    render(<AnnouncementBanner id="a" title="Hello" fixed={false} />);
    expect(offset()).toBe("");

    cleanup();
    render(<AnnouncementBanner id="a" title="Hello" />);
    expect(offset()).toBe("0px");

    fireEvent.click(screen.getByRole("button", { name: /dismiss/i }));
    expect(offset()).toBe("");
  });

  it("stays dismissed", () => {
    render(<AnnouncementBanner id="a" title="Hello" />).unmount();
    render(<AnnouncementBanner id="a" title="Hello" />);
    fireEvent.click(screen.getByRole("button", { name: /dismiss/i }));
    expect(screen.queryByRole("complementary")).toBeNull();

    cleanup();
    render(<AnnouncementBanner id="a" title="Hello" />);
    expect(screen.queryByRole("complementary")).toBeNull();
  });

  it("opens the welcome modal only on the first visit", () => {
    vi.useFakeTimers();
    show();
    wait();
    fireEvent.keyDown(screen.getByRole("dialog"), { key: "Escape" });

    cleanup();
    show();
    wait();
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
