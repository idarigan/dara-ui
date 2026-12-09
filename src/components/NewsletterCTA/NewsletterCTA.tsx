import React, { useId, useState } from "react";
import { Button } from "../Button/Button";
import { CheckIcon, MailIcon } from "../Icons";
import { Input } from "../Input/Input";
import { useI18n } from "../LanguageChanger/LanguageChanger";

export interface NewsletterCTAProps {
  /**
   * Heading, defaults to the translated title
   */
  title?: React.ReactNode;
  /**
   * Text under the heading, defaults to the translated text
   */
  description?: React.ReactNode;
  /**
   * Input placeholder
   */
  placeholder?: string;
  /**
   * Submit button text
   */
  buttonLabel?: string;
  /**
   * Message shown after subscribing
   */
  successMessage?: React.ReactNode;
  /**
   * Small text under the form, pass false to hide it
   */
  privacyText?: React.ReactNode;
  /**
   * Layout
   * - card: centered glass card with a glow
   * - inline: one compact row
   * @default "card"
   */
  variant?: "card" | "inline";
  /**
   * Glow around the card
   * @default true
   */
  glow?: boolean;
  /**
   * Called with the email, may be async, throw to show the error message
   */
  onSubscribe?: (email: string) => void | Promise<void>;
  /**
   * Additional className
   */
  className?: string;
}

type Status = "idle" | "loading" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Dara UI NewsletterCTA - Email subscribe block
 *
 * Features:
 * - Card and inline layouts on a glass surface with soft aurora glows
 * - Email validation, loading, success and error states
 * - Async onSubscribe, a thrown error shows the error message
 * - Announces results to screen readers
 * - Translated defaults for every text, all of them overridable
 * - Email field stays left-to-right inside RTL pages
 */
export const NewsletterCTA: React.FC<NewsletterCTAProps> = ({
  title,
  description,
  placeholder,
  buttonLabel,
  successMessage,
  privacyText,
  variant = "card",
  glow = true,
  onSubscribe,
  className = "",
}) => {
  const { t } = useI18n();
  const id = useId();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [touched, setTouched] = useState(false);

  const invalid = !emailPattern.test(email.trim());
  const inline = variant === "inline";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setTouched(true);
    if (invalid || status === "loading") return;

    setStatus("loading");
    try {
      await onSubscribe?.(email.trim());
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  const form = (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`flex w-full gap-3 ${inline ? "flex-col sm:flex-row sm:items-start" : "flex-col sm:flex-row sm:items-start"}`}
    >
      <div className="min-w-0 flex-1">
        <Input
          id={`${id}-email`}
          type="email"
          dir="ltr"
          fullWidth
          autoComplete="email"
          aria-label={t("newsletter.emailLabel")}
          placeholder={placeholder ?? t("newsletter.placeholder")}
          value={email}
          onChange={(event) => {
            setEmail(event.target.value);
            if (status === "error") setStatus("idle");
          }}
          leftIcon={<MailIcon />}
          validation={
            (touched && invalid) || status === "error" ? "error" : undefined
          }
          errorMessage={
            status === "error" ? t("newsletter.error") : t("newsletter.invalid")
          }
        />
      </div>
      <Button
        type="submit"
        variant="gradient"
        glow="primary"
        loading={status === "loading"}
        className="sm:mt-0"
      >
        {status === "loading"
          ? t("newsletter.subscribing")
          : (buttonLabel ?? t("newsletter.subscribe"))}
      </Button>
    </form>
  );

  const success = (
    <div
      role="status"
      className="flex items-center justify-center gap-3 py-2 text-[var(--color-success)]"
    >
      <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full border border-[var(--color-success)] bg-[var(--color-success-light)]">
        <CheckIcon className="h-5 w-5" />
      </span>
      <p className="text-sm font-medium" dir="auto">
        {successMessage ?? t("newsletter.success")}
      </p>
    </div>
  );

  const privacy = privacyText !== false && (
    <p className="text-xs text-[var(--color-text-tertiary)]" dir="auto">
      {privacyText ?? t("newsletter.privacy")}
    </p>
  );

  // ============================================
  // INLINE
  // ============================================
  if (inline) {
    return (
      <div
        className={`glass flex flex-col gap-4 p-5 md:flex-row md:items-center md:gap-8 ${className}`}
      >
        <div className="md:max-w-xs">
          <h3
            className="font-heading text-lg font-bold text-[var(--color-text-primary)]"
            dir="auto"
          >
            {title ?? t("newsletter.title")}
          </h3>
          <p
            className="mt-1 text-sm text-[var(--color-text-secondary)]"
            dir="auto"
          >
            {description ?? t("newsletter.text")}
          </p>
        </div>
        <div className="flex flex-1 flex-col gap-2">
          {status === "success" ? success : form}
          {status !== "success" && privacy}
        </div>
      </div>
    );
  }

  // ============================================
  // CARD
  // ============================================
  return (
    <section
      className={`glass relative overflow-hidden p-8 text-center md:p-12 ${glow ? "glow-primary" : ""} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 start-[-4rem] h-64 w-64 rounded-full opacity-40 blur-3xl"
        style={{ background: "var(--color-primary)" }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 end-[-4rem] h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ background: "var(--color-secondary)" }}
      />

      <div className="relative mx-auto flex max-w-xl flex-col items-center gap-5">
        <span
          aria-hidden="true"
          className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--color-primary-light)] text-[var(--color-primary)] shadow-[var(--shadow-glow-primary)]"
        >
          <MailIcon className="h-7 w-7" />
        </span>
        <div>
          <h2
            className="text-gradient-hero font-heading text-3xl font-bold md:text-4xl"
            dir="auto"
          >
            {title ?? t("newsletter.title")}
          </h2>
          <p
            className="mt-3 text-base leading-relaxed text-[var(--color-text-secondary)]"
            dir="auto"
          >
            {description ?? t("newsletter.text")}
          </p>
        </div>
        <div className="w-full text-start">
          {status === "success" ? success : form}
        </div>
        {status !== "success" && privacy}
      </div>
    </section>
  );
};

NewsletterCTA.displayName = "NewsletterCTA";
export default NewsletterCTA;
