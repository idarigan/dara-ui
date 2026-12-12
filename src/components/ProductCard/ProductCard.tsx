import React from "react";
import { Badge } from "../Badge/Badge";
import Button from "../Button/Button";
import { CartIcon } from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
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
   * Product currency symbol
   * @default "$"
   */
  currency?: string;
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
 * Dara UI ProductCard - Glass product card that matches the blog card
 *
 * Features:
 * - Same shell as BlogCard: cover, badges, divided footer, tilt and glow
 * - Sale badge with the discount percentage when both prices are numbers
 * - Out of stock layer over the cover and a disabled button
 * - Stars, review count, tags and a price row that wraps instead of overlapping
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

  const formatPrice = (value: number | string) =>
    typeof value === "string" ? value : `${currency}${value.toFixed(2)}`;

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
      aspect="4 / 3"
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
          <div className="absolute inset-0 z-[2] flex items-center justify-center bg-black/55">
            <span className="font-heading text-xs font-bold uppercase tracking-wider text-white">
              {t("productLabels.outOfStock")}
            </span>
          </div>
        ) : undefined
      }
      footer={
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
            <div className="flex items-baseline gap-2 whitespace-nowrap">
              <span
                className={`font-heading text-xl font-bold ${onSale ? "text-[var(--color-danger)]" : "text-[var(--color-text-primary)]"}`}
              >
                {formatPrice(price)}
              </span>
              {onSale && originalPrice && (
                <span className="font-mono text-xs text-[var(--color-text-tertiary)] line-through">
                  {formatPrice(originalPrice)}
                </span>
              )}
            </div>
            {rating > 0 && (
              <span className="ms-auto flex items-center gap-1 whitespace-nowrap text-xs">
                <span
                  className="flex leading-none text-[var(--color-warning)]"
                  aria-hidden="true"
                >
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

      {description && (
        <p
          className="mt-2 line-clamp-2 flex-1 text-sm text-[var(--color-text-secondary)]"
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
