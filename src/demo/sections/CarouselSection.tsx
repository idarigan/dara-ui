import { BlogCard, Carousel, ProductCard, useI18n } from "../../index";
import { Preview, Section } from "../shared/Section";
import { useDemoPrice } from "../shared/useDemoPrice";

const blogKeys = ["glass", "system", "tilt", "motion"] as const;

const productKeys = [
  { key: "box", price: 79.99, old: undefined, stock: true },
  { key: "lamp", price: 49.99, old: 69.99, stock: true },
  { key: "controller", price: 59.99, old: undefined, stock: false },
  { key: "drive", price: 24.99, old: 34.99, stock: true },
] as const;

const slideKeys = ["one", "two", "three"] as const;

const slideGradients = ["primary", "secondary", "accent"] as const;

export const CarouselSection = () => {
  const { t } = useI18n();
  const { currency, amount } = useDemoPrice();

  return (
    <Section
      id="carousel"
      title={t("demo.sections.carousel.title")}
      description={t("demo.sections.carousel.description")}
    >
      <Preview
        title={t("demo.carousel.cardsTitle")}
        code={`<Carousel perView={{ base: 1, sm: 2, md: 3 }}>\n  <BlogCard ... />\n</Carousel>`}
      >
        <p className="w-full text-xs text-[var(--color-text-tertiary)]">
          {t("demo.carousel.hint")}
        </p>
        <div className="w-full min-w-0">
          <Carousel>
            {blogKeys.map((key, index) => (
              <BlogCard
                key={key}
                title={t(`demo.cards.blog.items.${key}.title`)}
                excerpt={t(`demo.cards.blog.items.${key}.excerpt`)}
                coverImage={`https://picsum.photos/seed/carousel-blog-${key}/400/250`}
                author={t(`demo.cards.blog.items.${key}.author`)}
                date={new Date(2026, 10, 20 - index * 6)}
                readTime={5 + index}
                category={t(`demo.cards.blog.items.${key}.category`)}
                link="#"
              />
            ))}
          </Carousel>
        </div>
      </Preview>

      <Preview
        title={t("demo.carousel.productsTitle")}
        code={`<Carousel perView={{ base: 1, sm: 2, lg: 4 }} autoPlay={4500}>\n  <ProductCard ... />\n</Carousel>`}
      >
        <div className="w-full min-w-0">
          <Carousel perView={{ base: 1, sm: 2, lg: 4 }} autoPlay={4500}>
            {productKeys.map((product) => (
              <ProductCard
                key={product.key}
                title={t(`demo.cards.product.items.${product.key}.title`)}
                description={t(
                  `demo.cards.product.items.${product.key}.description`,
                )}
                category={t(`demo.cards.product.items.${product.key}.category`)}
                price={amount(product.price)}
                originalPrice={product.old && amount(product.old)}
                currency={currency}
                onSale={!!product.old}
                inStock={product.stock}
                rating={4.5}
                reviewCount={96}
                image={`https://picsum.photos/seed/carousel-product-${product.key}/400/250`}
                link="#"
              />
            ))}
          </Carousel>
        </div>
      </Preview>

      <Preview
        title={t("demo.carousel.fadeTitle")}
        code={`<Carousel variant="fade" autoPlay={5000} aspectRatio="16 / 9">\n  <img src="..." alt="" />\n</Carousel>`}
      >
        <p className="w-full text-xs text-[var(--color-text-tertiary)]">
          {t("demo.carousel.fadeHint")}
        </p>
        <div className="w-full min-w-0">
          <Carousel variant="fade" autoPlay={5000} aspectRatio="16 / 9">
            {slideKeys.map((key, index) => (
              <div key={key} className="relative h-full w-full">
                <img
                  src={`https://picsum.photos/seed/carousel-fade-${key}/1400/800`}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-0"
                  style={{
                    background: `linear-gradient(115deg, color-mix(in srgb, var(--color-${slideGradients[index]}-solid) 55%, transparent), transparent 70%)`,
                  }}
                />
                <div className="absolute inset-x-0 bottom-0 max-w-xl p-6 pb-14 md:p-10 md:pb-16">
                  <h3
                    className="font-heading text-2xl font-bold text-white md:text-4xl"
                    dir="auto"
                  >
                    {t(`demo.carousel.slides.${key}.title`)}
                  </h3>
                  <p
                    className="mt-2 hyphens-auto text-justify text-sm text-white/85 md:text-base"
                    dir="auto"
                  >
                    {t(`demo.carousel.slides.${key}.text`)}
                  </p>
                </div>
              </div>
            ))}
          </Carousel>
        </div>
      </Preview>
    </Section>
  );
};
