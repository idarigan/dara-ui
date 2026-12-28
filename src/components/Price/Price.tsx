import React from "react";
import { TomanIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { localeFor } from "../shared/locale";

// ============================================
// TYPES
// ============================================

/** "toman" draws the Toman icon, any other string is used as the symbol */
export type Currency = "$" | "toman" | (string & {});

export interface PriceProps {
  /**
   * Amount, a string is shown as it is
   */
  value: number | string;
  /**
   * Currency of the amount
   * @default "$"
   */
  currency?: Currency;
  /**
   * Fraction digits of a numeric value
   * @default 2, and 0 for Toman
   */
  decimals?: number;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// COMPONENT
// ============================================

/**
 * Dara UI Price - An amount with its currency
 *
 * Features:
 * - Symbol before the amount, the Toman icon after it in reading order
 * - Toman amounts are grouped and use the digits of the active language
 */
export const Price: React.FC<PriceProps> = ({
  value,
  currency = "$",
  decimals,
  className = "",
}) => {
  const { t, language } = useI18n();

  if (currency !== "toman") {
    const text =
      typeof value === "string"
        ? value
        : `${currency}${value.toFixed(decimals ?? 2)}`;

    return (
      <span className={className} dir="ltr">
        {text}
      </span>
    );
  }

  const amount =
    typeof value === "string"
      ? value
      : new Intl.NumberFormat(localeFor(language), {
          minimumFractionDigits: decimals ?? 0,
          maximumFractionDigits: decimals ?? 0,
        }).format(value);

  return (
    <span
      className={`inline-flex items-center gap-[0.2em] whitespace-nowrap ${className}`}
    >
      <span>{amount}</span>
      <TomanIcon title={t("productLabels.toman")} />
    </span>
  );
};

Price.displayName = "Price";
export default Price;
