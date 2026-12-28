import React, { useEffect, useRef, useState, useId } from "react";
import { createPortal } from "react-dom";
import Button from "../Button/Button";

// ============================================
// TYPES
// ============================================
export interface ModalProps {
  /**
   * Whether the modal is open
   * @default false
   */
  isOpen: boolean;
  /**
   * Callback when modal closes
   */
  onClose: () => void;
  /**
   * Modal title
   */
  title?: React.ReactNode;
  /**
   * Modal content
   */
  children: React.ReactNode;
  /**
   * Modal size
   * @default "md"
   */
  size?: "sm" | "md" | "lg" | "xl" | "full";
  /**
   * Close on backdrop click
   * @default true
   */
  closeOnBackdropClick?: boolean;
  /**
   * Close on Escape key
   * @default true
   */
  closeOnEscape?: boolean;
  /**
   * Confirm button text
   */
  confirmText?: string;
  /**
   * Cancel button text
   */
  cancelText?: string;
  /**
   * Callback when confirm is clicked
   */
  onConfirm?: () => void;
  /**
   * Additional className for modal content
   */
  className?: string;
  /**
   * Remove the padding, header and footer so the content fills the surface
   * @default false
   */
  bare?: boolean;
  /**
   * Vertical position of the modal
   * @default "center"
   */
  placement?: "center" | "top";
  /**
   * Show the close button
   * @default true
   */
  showClose?: boolean;
  /**
   * Accessible name when there is no title
   */
  ariaLabel?: string;
  /**
   * Accessible label of the close button
   * @default "Close modal"
   */
  closeLabel?: string;
}

// ============================================
// COMPONENT
// ============================================
/**
 * Dara UI Modal - Theme-aware modal with glass styling
 *
 * Features:
 * - Theme-aware overlay with backdrop blur
 * - Glass-heavy styling with CSS variables
 * - Scale-in animation
 * - Portal rendering
 * - Focus management
 * - Keyboard support (Escape to close)
 */
const ANIMATION_DURATION = 300;

const FOCUSABLE =
  'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])';

// Open modals, the last one is on top
const modalStack: string[] = [];
let previousOverflow = "";

// ----- Sizes -----
const sizeStyles = {
  sm: "sm:max-w-sm",
  md: "sm:max-w-md",
  lg: "sm:max-w-lg",
  xl: "sm:max-w-xl",
  full: "sm:max-w-6xl",
};

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
  closeOnBackdropClick = true,
  closeOnEscape = true,
  confirmText,
  cancelText,
  onConfirm,
  className = "",
  bare = false,
  placement = "center",
  showClose = true,
  ariaLabel,
  closeLabel = "Close modal",
}) => {
  const id = useId();
  const titleId = `${id}-title`;
  const bodyId = `${id}-body`;

  const panelRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const pressedBackdropRef = useRef(false);
  const onCloseRef = useRef(onClose);
  const closeOnEscapeRef = useRef(closeOnEscape);

  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    onCloseRef.current = onClose;
    closeOnEscapeRef.current = closeOnEscape;
  }, [onClose, closeOnEscape]);

  // Handle open/close animation
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement;
      setMounted(true);
      timer = setTimeout(() => setVisible(true), 20);
    } else {
      setVisible(false);
      timer = setTimeout(() => setMounted(false), ANIMATION_DURATION);
    }

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Scroll lock, keyboard and focus
  const active = isOpen && mounted;

  useEffect(() => {
    if (!active) return;

    if (modalStack.length === 0) {
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
    }
    modalStack.push(id);

    const focusTimer = setTimeout(() => {
      const panel = panelRef.current;
      if (panel && !panel.contains(document.activeElement)) panel.focus();
    }, 30);

    const handleKeyDown = (e: KeyboardEvent) => {
      const panel = panelRef.current;
      if (!panel || modalStack[modalStack.length - 1] !== id) return;

      if (e.key === "Escape") {
        if (closeOnEscapeRef.current && !e.defaultPrevented) {
          e.preventDefault();
          onCloseRef.current();
        }
        return;
      }

      if (e.key !== "Tab") return;

      const focusables = panel.querySelectorAll<HTMLElement>(FOCUSABLE);
      if (focusables.length === 0) {
        e.preventDefault();
        panel.focus();
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const current = document.activeElement;
      const outside = current === panel || !panel.contains(current);

      if (e.shiftKey && (current === first || outside)) {
        e.preventDefault();
        last.focus();
      } else if (
        !e.shiftKey &&
        (current === last || !panel.contains(current))
      ) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      modalStack.splice(modalStack.indexOf(id), 1);
      if (modalStack.length === 0) {
        document.body.style.overflow = previousOverflow;
      }
      previousFocusRef.current?.focus();
    };
  }, [active, id]);

  // A drag that ends on the backdrop should not close the modal
  const handleBackdropMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    pressedBackdropRef.current = e.target === e.currentTarget;
  };

  const handleBackdropClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const pressed = pressedBackdropRef.current;
    pressedBackdropRef.current = false;

    if (closeOnBackdropClick && pressed && e.target === e.currentTarget) {
      onClose();
    }
  };

  // Handle confirm
  const handleConfirm = () => {
    onConfirm?.();
    onClose();
  };

  if (!mounted) return null;

  const closeButton = (position: string) => (
    <button
      type="button"
      onClick={onClose}
      className={`${position} flex h-9 w-9 flex-shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--color-bg-elevated)] text-xl leading-none text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]`}
      aria-label={closeLabel}
      title={closeLabel}
    >
      &times;
    </button>
  );

  // Portal rendering
  return createPortal(
    <div
      className={`
        fixed inset-0 z-[10001]
        flex justify-center p-3 sm:p-6
        ${placement === "top" ? "items-start pt-[10vh] sm:pt-[12vh]" : "items-end sm:items-center"}
        bg-[color-mix(in_srgb,var(--color-scrim)_60%,transparent)] backdrop-blur-sm
        transition-opacity duration-300
        ${visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
      onMouseDown={handleBackdropMouseDown}
      onClick={handleBackdropClick}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? titleId : undefined}
        aria-label={!title ? ariaLabel : undefined}
        aria-describedby={bare ? undefined : bodyId}
        tabIndex={-1}
        className={`
          glass-heavy
          relative flex w-full flex-col overflow-hidden outline-none
          max-h-[85dvh] ${sizeStyles[size]}
          transition-all duration-300 ease-[var(--ease-in-out,cubic-bezier(0.4,0,0.2,1))]
          ${visible ? "translate-y-0 scale-100" : "translate-y-4 scale-95"}
          ${className}
        `}
        style={{
          background:
            "color-mix(in srgb, var(--color-bg-elevated) 96%, transparent)",
        }}
      >
        {bare ? (
          <>
            {title && (
              <span id={titleId} className="sr-only">
                {title}
              </span>
            )}
            {showClose && closeButton("absolute end-3 top-3 z-10")}
            <div className="min-h-0 overflow-y-auto">{children}</div>
          </>
        ) : (
          <>
            {/* Header */}
            {(title || showClose) && (
              <div className="flex items-center gap-4 border-b border-[var(--color-border-secondary)] px-6 py-4">
                {title && (
                  <h3
                    id={titleId}
                    className="min-w-0 flex-1 font-heading text-lg font-bold text-[var(--color-text-primary)]"
                  >
                    {title}
                  </h3>
                )}
                {showClose && closeButton("ms-auto")}
              </div>
            )}

            {/* Body */}
            <div
              id={bodyId}
              className="min-h-0 overflow-y-auto overscroll-contain px-6 py-5 text-justify font-sans text-sm leading-7 text-[var(--color-text-secondary)]"
            >
              {children}
            </div>

            {/* Footer - using Button component */}
            {(confirmText || cancelText) && (
              <div className="flex flex-wrap justify-end gap-3 border-t border-[var(--color-border-secondary)] px-6 py-4 [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-primary)_22%,transparent)]">
                {cancelText && (
                  <Button variant="glass" onClick={onClose}>
                    {cancelText}
                  </Button>
                )}
                {confirmText && (
                  <Button variant="primary" onClick={handleConfirm}>
                    {confirmText}
                  </Button>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>,
    document.body,
  );
};

Modal.displayName = "Modal";
export default Modal;
