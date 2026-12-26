import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { Dropdown } from "./Dropdown";
import { Modal } from "../Modal/Modal";

// ============================================
// SETUP
// ============================================
const options = [
  { value: "a", label: "New York" },
  { value: "b", label: "Tehran" },
];

Element.prototype.scrollIntoView = () => {};

const open = () =>
  fireEvent.click(screen.getByRole("button", { name: /city/i }));

afterEach(cleanup);

// ============================================
// TESTS
// ============================================
describe("Dropdown keyboard", () => {
  it("lets the search field use Space, Home and End", () => {
    const onChange = vi.fn();
    render(
      <Dropdown
        label="City"
        options={options}
        searchable
        onChange={onChange}
      />,
    );
    open();
    const search = screen.getByRole("combobox");

    for (const key of [" ", "Home", "End"]) {
      expect(fireEvent.keyDown(search, { key })).toBe(true);
    }
    expect(onChange).not.toHaveBeenCalled();
  });

  it("closes only itself on Escape inside a modal", () => {
    const onClose = vi.fn();
    render(
      <Modal isOpen onClose={onClose} title="Settings">
        <Dropdown label="City" options={options} searchable />
      </Modal>,
    );
    open();
    fireEvent.keyDown(screen.getByRole("combobox"), { key: "Escape" });

    expect(onClose).not.toHaveBeenCalled();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: /city/i }),
    );
  });
});
