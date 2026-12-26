import React, { useEffect, useRef, useCallback, useState, useId } from "react";
import { createPortal } from "react-dom";
import Button from "../Button/Button";
import { FolderIcon } from "../Icons";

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
  const modalRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);

  // Size styles
  const sizeStyles = {
    sm: "max-w-sm",
    md: "max-w-md",
    lg: "max-w-lg",
    xl: "max-w-xl",
    full: "max-w-6xl",
  };

  // Handle open/close animation
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;

    if (isOpen) {
      setMounted(true);
      setVisible(false);

      timer = setTimeout(() => {
        setVisible(true);
      }, 20);
    } else {
      setVisible(false);

      timer = setTimeout(() => {
        setMounted(false);
      }, ANIMATION_DURATION);
    }

    return () => clearTimeout(timer);
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    if (!isOpen || !closeOnEscape) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !e.defaultPrevented) onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, closeOnEscape, onClose]);

  // Focus management
  useEffect(() => {
    if (!isOpen) {
      previousFocusRef.current?.focus();
      return;
    }

    previousFocusRef.current = document.activeElement as HTMLElement;
    const t = setTimeout(() => modalRef.current?.focus(), 30);

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab" || !modalRef.current) return;
      const focusables = modalRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])',
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      // The dialog itself holds focus right after opening
      const onDialog = active === modalRef.current;

      if (e.shiftKey && (active === first || onDialog)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleTab);
    return () => {
      clearTimeout(t);
      document.removeEventListener("keydown", handleTab);
    };
  }, [isOpen]);

  // Handle backdrop click
  const handleBackdropClick = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (closeOnBackdropClick && e.target === e.currentTarget) {
        onClose();
      }
    },
    [closeOnBackdropClick, onClose],
  );

  // Handle confirm
  const handleConfirm = useCallback(() => {
    onConfirm?.();
    onClose();
  }, [onConfirm, onClose]);

  // Don't render anything if shouldRender is false
  if (!mounted) return null;

  // Portal rendering
  return createPortal(
    <div
      ref={modalRef}
      className={`
        fixed inset-0 z-[10001]
        flex justify-center
        ${placement === "top" ? "items-start pt-[12vh]" : "items-center"}
        bg-[var(--color-bg-primary)]/60 backdrop-blur-[6px]
        transition-all duration-300 ease-[var(--ease-in-out,cubic-bezier(0.4,0,0.2,1))]
        ${visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
      `}
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? titleId : undefined}
      aria-label={!title ? ariaLabel : undefined}
      tabIndex={-1}
    >
      <div
        className={`
          glass-heavy
          ${bare ? "relative max-h-[88vh] overflow-hidden" : "p-8"}
          w-[90%] ${sizeStyles[size]}
          transition-all duration-300 ease-[var(--ease-in-out,cubic-bezier(0.4,0,0.2,1))]
          ${visible ? "scale-100 opacity-100" : "scale-90 opacity-0"}
          ${className}
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {bare ? (
          <>
            {title && (
              <span id={titleId} className="sr-only">
                {title}
              </span>
            )}
            {showClose && (
              <button
                onClick={onClose}
                className="absolute end-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--color-bg-elevated)]/70 text-xl leading-none text-[var(--color-text-secondary)] backdrop-blur transition-colors duration-180 hover:text-[var(--color-text-primary)]"
                aria-label={closeLabel}
                title={closeLabel}
              >
                &times;
              </button>
            )}
            {children}
          </>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              {title && (
                <h3
                  id={titleId}
                  className="font-heading text-xl font-bold text-[var(--color-text-primary)] flex items-center gap-2"
                >
                  <FolderIcon className="h-5 w-5 flex-shrink-0 text-[var(--color-primary)]" />
                  {title}
                </h3>
              )}
              {showClose && (
                <button
                  onClick={onClose}
                  className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] text-2xl leading-none transition-colors duration-180"
                  aria-label={closeLabel}
                  title="Close"
                >
                  &times;
                </button>
              )}
            </div>

            {/* Body */}
            <div className="text-[var(--color-text-secondary)] mb-4 font-sans text-sm leading-relaxed">
              {children}
            </div>

            {/* Footer - using Button component */}
            {(confirmText || cancelText) && (
              <div className="flex gap-3 mt-6 [&_button:focus-visible]:outline-none [&_button:focus-visible]:shadow-[0_0_0_4px_color-mix(in_srgb,var(--color-primary)_22%,transparent)]">
                {confirmText && (
                  <Button variant="primary" onClick={handleConfirm}>
                    {confirmText}
                  </Button>
                )}
                {cancelText && (
                  <Button variant="glass" onClick={onClose}>
                    {cancelText}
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
