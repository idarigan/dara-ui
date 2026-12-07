import React, {
  forwardRef,
  useCallback,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ErrorIcon, SuccessIcon } from "../Icons";

export interface TextareaProps extends Omit<
  React.TextareaHTMLAttributes<HTMLTextAreaElement>,
  "size"
> {
  /**
   * Textarea size
   * @default "md"
   */
  size?: "sm" | "md" | "lg";
  /**
   * Validation state
   */
  validation?: "success" | "error" | "warning";
  /**
   * Error message
   */
  errorMessage?: string;
  /**
   * Success message
   */
  successMessage?: string;
  /**
   * Label text
   */
  label?: string;
  /**
   * Helper text
   */
  helperText?: string;
  /**
   * Glow focus effect
   * @default true
   */
  glowFocus?: boolean;
  /**
   * Full width
   * @default false
   */
  fullWidth?: boolean;
  /**
   * Resize handle direction
   * @default "vertical"
   */
  resize?: "none" | "vertical" | "horizontal" | "both";
  /**
   * Grow with the content instead of scrolling
   * @default false
   */
  autoGrow?: boolean;
  /**
   * Show a character counter, with the limit when maxLength is set
   * @default false
   */
  showCount?: boolean;
}

/**
 * Dara UI Textarea
 *
 * Features:
 * - Same glass surface, focus glow and validation states as Input
 * - Label, helper, error and success messages
 * - Optional auto-grow with the content
 * - Optional character counter that warns near the limit
 * - Resize handle control
 * - Works controlled and uncontrolled
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      size = "md",
      validation,
      errorMessage,
      successMessage,
      label,
      helperText,
      glowFocus = true,
      fullWidth = false,
      resize = "vertical",
      autoGrow = false,
      showCount = false,
      rows = 4,
      maxLength,
      disabled = false,
      className = "",
      placeholder,
      value,
      defaultValue,
      onChange,
      onFocus,
      onBlur,
      id,
      ...props
    },
    ref,
  ) => {
    const generatedId = useId();
    const textareaId = id || generatedId;
    const innerRef = useRef<HTMLTextAreaElement | null>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [length, setLength] = useState(
      () => String(value ?? defaultValue ?? "").length,
    );
    const currentLength = value !== undefined ? String(value).length : length;

    const setRefs = useCallback(
      (node: HTMLTextAreaElement | null) => {
        innerRef.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) {
          (ref as React.MutableRefObject<HTMLTextAreaElement | null>).current =
            node;
        }
      },
      [ref],
    );

    const grow = useCallback(() => {
      const el = innerRef.current;
      if (!el || !autoGrow) return;
      el.style.height = "auto";
      el.style.height = `${el.scrollHeight}px`;
    }, [autoGrow]);

    useLayoutEffect(() => {
      grow();
    }, [grow, value, currentLength]);

    const baseStyles =
      "w-full font-sans transition-all duration-180 outline-none disabled:opacity-60 disabled:cursor-not-allowed placeholder:text-[var(--color-text-tertiary)]";

    const bgStyles =
      "bg-[var(--color-bg-tertiary)] hover:bg-[var(--color-bg-elevated)] focus:bg-[var(--color-bg-elevated)]";

    const borderStyles = {
      default:
        "border border-[var(--color-border-primary)] focus:border-[var(--color-primary)]",
      success:
        "border border-[var(--color-success)] focus:border-[var(--color-success)]",
      error:
        "border border-[var(--color-danger)] focus:border-[var(--color-danger)]",
      warning:
        "border border-[var(--color-warning)] focus:border-[var(--color-warning)]",
    };

    const glowStyles = glowFocus
      ? {
          default:
            "focus:shadow-[var(--shadow-glow-primary),0_0_0_4px_color-mix(in_srgb,var(--color-primary)_22%,transparent)]",
          success:
            "focus:shadow-[var(--shadow-glow-success),0_0_0_4px_color-mix(in_srgb,var(--color-success)_22%,transparent)]",
          error:
            "focus:shadow-[var(--shadow-glow-danger),0_0_0_4px_color-mix(in_srgb,var(--color-danger)_22%,transparent)]",
          warning:
            "focus:shadow-[var(--shadow-glow-warning),0_0_0_4px_color-mix(in_srgb,var(--color-warning)_22%,transparent)]",
        }[validation || "default"]
      : "";

    const sizes = {
      sm: "px-3 py-1.5 text-sm",
      md: "px-4 py-3 text-base",
      lg: "px-5 py-3.5 text-lg",
    };

    const resizes = {
      none: "resize-none",
      vertical: "resize-y",
      horizontal: "resize-x",
      both: "resize",
    };

    const classes = [
      baseStyles,
      bgStyles,
      borderStyles[validation || "default"],
      glowStyles,
      "rounded-[14px]",
      sizes[size],
      autoGrow ? "resize-none overflow-hidden" : resizes[resize],
      className,
    ]
      .filter(Boolean)
      .join(" ");

    const getLabelColor = () => {
      if (disabled) return "text-[var(--color-text-tertiary)]";
      if (validation === "error") return "text-[var(--color-danger)]";
      if (validation === "success") return "text-[var(--color-success)]";
      if (validation === "warning") return "text-[var(--color-warning)]";
      if (isFocused) return "text-[var(--color-primary)]";
      return "text-[var(--color-text-secondary)]";
    };

    const getCountColor = () => {
      if (maxLength === undefined) return "text-[var(--color-text-tertiary)]";
      if (currentLength >= maxLength) return "text-[var(--color-danger)]";
      if (currentLength >= maxLength * 0.9)
        return "text-[var(--color-warning)]";
      return "text-[var(--color-text-tertiary)]";
    };

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      setLength(event.target.value.length);
      onChange?.(event);
      grow();
    };

    const handleFocus = (event: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(true);
      onFocus?.(event);
    };

    const handleBlur = (event: React.FocusEvent<HTMLTextAreaElement>) => {
      setIsFocused(false);
      onBlur?.(event);
    };

    const hasMessage = helperText || errorMessage || successMessage;

    return (
      <div className={`${fullWidth ? "w-full" : ""} flex flex-col gap-1.5`}>
        {label && (
          <label
            htmlFor={textareaId}
            className={`text-sm font-medium font-sans transition-colors duration-180 ${getLabelColor()}`}
          >
            {label}
          </label>
        )}
        <textarea
          ref={setRefs}
          id={textareaId}
          rows={rows}
          maxLength={maxLength}
          className={classes}
          placeholder={placeholder}
          value={value}
          defaultValue={defaultValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          aria-invalid={validation === "error" || undefined}
          aria-label={!label ? placeholder || "Textarea" : undefined}
          {...props}
        />
        {(hasMessage || showCount) && (
          <div className="flex items-start gap-3 text-xs">
            <div className="min-w-0 flex-1">
              {validation === "error" && errorMessage && (
                <span className="flex items-center gap-1.5 text-[var(--color-danger)]">
                  <ErrorIcon /> {errorMessage}
                </span>
              )}
              {validation === "success" && successMessage && (
                <span className="flex items-center gap-1.5 text-[var(--color-success)]">
                  <SuccessIcon /> {successMessage}
                </span>
              )}
              {!validation && helperText && (
                <span className="text-[var(--color-text-tertiary)]">
                  {helperText}
                </span>
              )}
            </div>
            {showCount && (
              <span
                className={`ms-auto flex-shrink-0 tabular-nums ${getCountColor()}`}
                dir="ltr"
              >
                {maxLength !== undefined
                  ? `${currentLength} / ${maxLength}`
                  : currentLength}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";
export default Textarea;
