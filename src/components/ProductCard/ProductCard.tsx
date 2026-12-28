import React from "react";
import { Badge } from "../Badge/Badge";
import Button from "../Button/Button";
import { CartIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { Price, type Currency } from "../Price/Price";
import { MediaCard } from "../shared/MediaCard";

export interface ProductCardProps {
  /**
   * Product title
   */
  title: string;
  /**
   * Product price
   */
  price: number | string;
  /**
   * Product currency symbol, or "toman" for the Toman icon
   * @default "$"
   */
  currency?: Currency;
  /**
   * Product image URL
   */
  image?: string;
  /**
   * Product description
   */
  description?: string;
  /**
   * Product rating (0-5)
   */
  rating?: number;
  /**
   * Number of reviews
   */
  reviewCount?: number;
  /**
   * Product category
   */
  category?: string;
  /**
   * Product tags
   */
  tags?: string[];
  /**
   * Is product on sale
   * @default false
   */
  onSale?: boolean;
  /**
   * Original price (for sale items)
   */
  originalPrice?: number | string;
  /**
   * Is product in stock
   * @default true
   */
  inStock?: boolean;
  /**
   * Product badge text (e.g., "New", "Limited")
   */
  badge?: string;
  /**
   * Badge variant
   * @default "primary"
   */
  badgeVariant?: "primary" | "secondary" | "success" | "danger" | "warning";
  /**
   * Product link URL
   */
  link?: string;
  /**
   * Callback when add to cart is clicked
   */
  onAddToCart?: () => void;
  /**
   * Callback when product is clicked
   */
  onClick?: () => void;
  /**
   * Glow variant color
   * @default "none"
   */
  glow?: "primary" | "secondary" | "accent" | "none";
  /**
   * Show the add-to-cart button
   * @default true
   */
  showQuickActions?: boolean;
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Dara UI ProductCard - Glass product card built on the same shell as the blog card
 *
 * Features:
 * - Same size, padding and cover ratio as BlogCard
 * - Rating on its own row under the title, so nothing competes with the price
 * - Price row where the old price sits beside the new one and wraps instead of overlapping
 * - Sale badge with the discount percentage when both prices are numbers
 * - Justified description with automatic hyphenation
 * - Out of stock layer over the cover and a disabled button
 * - Whole card links to the product through the title
 */
export const ProductCard: React.FC<ProductCardProps> = ({
  title,
  price,
  currency = "$",
  image,
  description,
  rating = 0,
  reviewCount = 0,
  category,
  tags = [],
  onSale = false,
  originalPrice,
  inStock = true,
  badge,
  badgeVariant = "primary",
  link,
  onAddToCart,
  onClick,
  glow = "none",
  showQuickActions = true,
  className = "",
}) => {
  const { t } = useI18n();

  const discount =
    onSale &&
    typeof price === "number" &&
    typeof originalPrice === "number" &&
    originalPrice > price
      ? `-${Math.round((1 - price / originalPrice) * 100)}%`
      : null;

  const filled = Math.round(rating);

  return (
    <MediaCard
      image={image}
      alt={title}
      glow={glow}
      onClick={onClick}
      label={title}
      className={className}
      badges={
        <>
          {badge && (
            <Badge variant={badgeVariant} size="sm" glow>
              {badge}
            </Badge>
          )}
          {onSale && (
            <Badge variant="danger" size="sm" glow>
              {discount ?? t("productLabels.sale")}
            </Badge>
          )}
        </>
      }
      cover={
        !inStock ? (
          <div className="absolute inset-0 z-[2] flex items-center justify-center bg-[color-mix(in_srgb,var(--color-scrim)_55%,transparent)]">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-[var(--color-on-media)]">
              {t("productLabels.outOfStock")}
            </span>
          </div>
        ) : undefined
      }
      footer={
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <span
              className={`font-heading text-xl font-bold ${onSale ? "text-[var(--color-danger)]" : "text-[var(--color-text-primary)]"}`}
            >
              <Price value={price} currency={currency} />
            </span>
            {onSale && originalPrice && (
              <span className="font-mono text-xs text-[var(--color-text-tertiary)]">
                <Price
                  value={originalPrice}
                  currency={currency}
                  className="line-through"
                />
              </span>
            )}
          </div>
          {showQuickActions && (
            <Button
              variant="primary"
              size="sm"
              fullWidth
              disabled={!inStock}
              leftIcon={<CartIcon className="h-4 w-4" />}
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart?.();
              }}
              className="relative z-[3]"
            >
              {inStock
                ? t("productLabels.addToCart")
                : t("productLabels.outOfStock")}
            </Button>
          )}
        </div>
      }
    >
      {category && (
        <span className="mb-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
          {category}
        </span>
      )}

      <h3
        className="line-clamp-2 font-heading text-lg font-bold leading-snug text-[var(--color-text-primary)] transition-colors duration-200 group-hover:text-[var(--color-primary)]"
        dir="auto"
      >
        {link ? (
          <a
            href={link}
            onClick={(e) => e.stopPropagation()}
            className="!text-inherit no-underline after:absolute after:inset-0 after:z-[2] focus-visible:underline"
          >
            {title}
          </a>
        ) : (
          title
        )}
      </h3>

      {rating > 0 && (
        <div
          className="mt-1.5 flex items-center gap-1.5 text-xs"
          role="img"
          aria-label={`${rating} / 5`}
        >
          <span className="flex leading-none text-[var(--color-warning)]">
            {"★".repeat(filled)}
            <span className="text-[var(--color-text-tertiary)]">
              {"☆".repeat(5 - filled)}
            </span>
          </span>
          {reviewCount > 0 && (
            <span className="text-[var(--color-text-tertiary)]">
              ({reviewCount})
            </span>
          )}
        </div>
      )}

      {description && (
        <p
          className="mt-2 line-clamp-3 flex-1 hyphens-auto text-justify text-sm text-[var(--color-text-secondary)]"
          dir="auto"
        >
          {description}
        </p>
      )}

      {tags.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--color-bg-tertiary)] px-1.5 py-0.5 font-mono text-[10px] text-[var(--color-text-tertiary)]"
            >
              #{tag}
            </span>
          ))}
          {tags.length > 3 && (
            <span className="font-mono text-[10px] text-[var(--color-text-tertiary)]">
              +{tags.length - 3}
            </span>
          )}
        </div>
      )}
    </MediaCard>
  );
};

ProductCard.displayName = "ProductCard";
export default ProductCard;
