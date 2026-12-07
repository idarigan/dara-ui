import React from "react";
import { ErrorIcon, InfoIcon, SparkleIcon, WarningIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface CalloutProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  /**
   * Callout kind
   * @default "info"
   */
  variant?: "info" | "tip" | "warning" | "danger";
  /**
   * Title, defaults to the translated variant name, pass false to hide it
   */
  title?: React.ReactNode;
  /**
   * Custom icon, pass false to hide it
   */
  icon?: React.ReactNode;
  /**
   * Soft glow around the callout
   * @default false
   */
  glow?: boolean;
  /**
   * Callout content
   */
  children?: React.ReactNode;
}

const variants = {
  info: { token: "--color-info", Icon: InfoIcon, label: "callout.info" },
  tip: { token: "--color-success", Icon: SparkleIcon, label: "callout.tip" },
  warning: {
    token: "--color-warning",
    Icon: WarningIcon,
    label: "callout.warning",
  },
  danger: { token: "--color-danger", Icon: ErrorIcon, label: "callout.danger" },
};

/**
 * Dara UI Callout - Highlighted note for articles
 *
 * Features:
 * - Info, tip, warning and danger variants colored from the theme
 * - Glass surface with a colored edge on the inline-start side, so it mirrors in RTL
 * - Translated default titles, custom or hidden title
 * - Custom icon or no icon
 * - Optional soft glow
 */
export const Callout = React.forwardRef<HTMLDivElement, CalloutProps>(
  (
    {
      variant = "info",
      title,
      icon,
      glow = false,
      className = "",
      style,
      children,
      ...props
    },
    ref,
  ) => {
    const { t } = useI18n();
    const config = variants[variant];
    const tone = `var(${config.token})`;
    const heading = title === undefined ? t(config.label) : title;

    return (
      <div
        ref={ref}
        role="note"
        className={`relative flex gap-3 rounded-[var(--radius-md)] border p-4 ${className}`}
        style={{
          background: `color-mix(in srgb, ${tone} 9%, transparent)`,
          borderColor: `color-mix(in srgb, ${tone} 28%, transparent)`,
          borderInlineStartWidth: 3,
          borderInlineStartColor: tone,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          boxShadow: glow
            ? `0 0 24px color-mix(in srgb, ${tone} 22%, transparent)`
            : undefined,
          ...style,
        }}
        {...props}
      >
        {icon !== false && (
          <span
            className="mt-0.5 flex-shrink-0"
            style={{ color: tone }}
            aria-hidden="true"
          >
            {icon ?? <config.Icon className="h-5 w-5" />}
          </span>
        )}
        <div className="min-w-0 flex-1" dir="auto">
          {heading !== false && heading !== null && (
            <p
              className="mb-1 font-heading text-sm font-semibold"
              style={{ color: tone }}
            >
              {heading}
            </p>
          )}
          <div className="text-sm leading-relaxed text-[var(--color-text-secondary)] [&>p+p]:mt-2">
            {children}
          </div>
        </div>
      </div>
    );
  },
);

Callout.displayName = "Callout";
export default Callout;
