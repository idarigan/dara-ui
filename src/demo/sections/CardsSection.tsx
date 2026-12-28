import {
  BlogCard,
  Card,
  CharacterCard,
  MoonIcon,
  ProductCard,
  QuestCard,
  StatsWidget,
  SwordsIcon,
  useI18n,
} from "../../index";
import { Preview, Section } from "../shared/Section";
import { useDemoPrice } from "../shared/useDemoPrice";

const threeDaysFromNow = new Date(
  Date.now() + 3 * 24 * 60 * 60 * 1000,
).toISOString();

const cardVariants = ["glass", "solid", "outline"] as const;

const glows = ["primary", "secondary", "accent"] as const;

export const CardsSection = () => {
  const { t } = useI18n();
  const { currency, amount } = useDemoPrice();

  const stats = [
    { label: t("demo.cards.character.focus"), value: 73 },
    { label: t("demo.cards.character.speed"), value: 85, color: "secondary" },
    { label: t("demo.cards.character.logic"), value: 92, color: "accent" },
    { label: t("demo.cards.character.insight"), value: 68, color: "warning" },
  ];

  return (
    <Section
      id="cards"
      title={t("demo.sections.cards.title")}
      description={t("demo.sections.cards.description")}
    >
      <Preview title={t("demo.cards.variants")} grid>
        {cardVariants.map((variant) => (
          <Card key={variant} variant={variant} float>
            <h3 className="font-heading font-bold">
              {t(`demo.labels.${variant}`)}
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {t("demo.cards.hover")}
            </p>
          </Card>
        ))}
      </Preview>

      <Preview title={t("demo.cards.glow")} grid>
        {glows.map((glow) => (
          <Card key={glow} float glow={glow}>
            <h3 className="font-heading font-bold">
              {t(`demo.labels.${glow}`)}
            </h3>
            <p className="text-sm text-[var(--color-text-secondary)]">
              {t("demo.cards.hover")}
            </p>
          </Card>
        ))}
      </Preview>

      <Preview title={t("demo.cards.quest.title")} grid>
        <QuestCard
          title={t("demo.cards.quest.buildCMS")}
          description={t("demo.cards.quest.buildCMSDesc")}
          xp={300}
          deadline="tomorrow"
          rank="S"
          glow="secondary"
        />
        <QuestCard
          title={t("demo.cards.quest.secureArchives")}
          description={t("demo.cards.quest.secureArchivesDesc")}
          xp={200}
          deadline={threeDaysFromNow}
          rank="A"
          glow="primary"
          requirements={[
            t("demo.cards.quest.reviews"),
            t("demo.cards.quest.tests"),
          ]}
        />
      </Preview>

      <Preview title={t("demo.cards.character.title")} grid>
        <CharacterCard
          name={t("demo.cards.character.explorerName")}
          subtitle={t("demo.cards.character.explorerSubtitle")}
          quote={t("demo.cards.character.explorerQuote")}
          icon={<MoonIcon />}
          rank="S"
          level={14}
          color="primary"
          details={[{ label: t("characterLabels.mbti"), value: "INTJ" }]}
          traits={[
            t("demo.cards.character.curious"),
            t("demo.cards.character.patient"),
          ]}
          stats={stats}
        />
        <CharacterCard
          name={t("demo.cards.character.builderName")}
          subtitle={t("demo.cards.character.builderSubtitle")}
          quote={t("demo.cards.character.builderQuote")}
          portrait="https://i.pravatar.cc/400?img=33"
          rank="A"
          level={9}
          color="secondary"
          statsView="bars"
          traits={[
            t("demo.cards.character.precise"),
            t("demo.cards.character.calm"),
          ]}
          stats={[
            {
              label: t("demo.cards.character.coding"),
              value: 95,
            },
            {
              label: t("demo.cards.character.precision"),
              value: 78,
              color: "accent",
            },
            {
              label: t("demo.cards.character.agility"),
              value: 64,
              color: "warning",
            },
          ]}
        />
        <CharacterCard
          name={t("demo.cards.character.explorerName")}
          subtitle={t("demo.cards.character.builderSubtitle")}
          icon={<SwordsIcon />}
          rank="B+"
          level={5}
          color="#f59e0b"
          statsView="rings"
          holo={false}
          stats={stats.slice(0, 3)}
        />
        <div className="md:col-span-2 xl:col-span-3">
          <CharacterCard
            layout="horizontal"
            name={t("demo.cards.character.builderName")}
            subtitle={t("demo.cards.character.builderSubtitle")}
            quote={t("demo.cards.character.builderQuote")}
            portrait="https://i.pravatar.cc/400?img=12"
            rank="S"
            level={21}
            color="accent"
            details={[{ label: t("characterLabels.mbti"), value: "ENTP" }]}
            traits={[
              t("demo.cards.character.precise"),
              t("demo.cards.character.calm"),
            ]}
            stats={stats}
          />
        </div>
      </Preview>

      <Preview title={t("demo.cards.stats.title")} grid>
        <StatsWidget
          title={t("demo.cards.stats.skills")}
          glow="secondary"
          stats={[
            {
              label: t("demo.cards.character.focus"),
              value: 73,
              color: "primary",
              trend: 12,
            },
            {
              label: t("demo.cards.character.speed"),
              value: 85,
              color: "secondary",
              trend: 8,
            },
            {
              label: t("demo.cards.character.insight"),
              value: 68,
              color: "warning",
              trend: -3,
            },
          ]}
        />
        <StatsWidget
          variant="bar"
          title={t("demo.cards.stats.vitals")}
          glow="primary"
          stats={[
            {
              label: t("demo.cards.stats.health"),
              value: 85,
              max: 100,
              unit: "HP",
              color: "danger",
              trend: -5,
            },
            {
              label: t("demo.cards.stats.mana"),
              value: 62,
              max: 100,
              unit: "MP",
              color: "secondary",
              trend: 15,
            },
            {
              label: t("demo.cards.stats.stamina"),
              value: 45,
              max: 100,
              unit: "SP",
              color: "warning",
            },
          ]}
        />
      </Preview>

      <Preview
        title={t("demo.cards.product.title")}
        grid
        code={`<ProductCard title="Desk lamp" price={2500000} currency="toman" link="/products/lamp" />`}
      >
        <ProductCard
          title={t("demo.cards.product.items.box.title")}
          price={amount(79.99)}
          currency={currency}
          image="https://picsum.photos/seed/box-set/400/300"
          description={t("demo.cards.product.items.box.description")}
          rating={4.5}
          reviewCount={128}
          category={t("demo.cards.product.items.box.category")}
          badge={t("demo.cards.product.limited")}
          badgeVariant="warning"
          link="#"
        />
        <ProductCard
          title={t("demo.cards.product.items.lamp.title")}
          price={amount(49.99)}
          currency={currency}
          originalPrice={amount(69.99)}
          onSale
          image="https://picsum.photos/seed/desk-lamp/400/300"
          description={t("demo.cards.product.items.lamp.description")}
          rating={5}
          reviewCount={89}
          category={t("demo.cards.product.items.lamp.category")}
          glow="primary"
          link="#"
        />
        <ProductCard
          title={t("demo.cards.product.items.controller.title")}
          price={amount(59.99)}
          currency={currency}
          image="https://picsum.photos/seed/controller/400/300"
          description={t("demo.cards.product.items.controller.description")}
          rating={4}
          reviewCount={203}
          category={t("demo.cards.product.items.controller.category")}
          inStock={false}
          link="#"
        />
      </Preview>

      <Preview title={t("demo.cards.blog.title")} grid>
        <BlogCard
          title={t("demo.cards.blog.items.glass.title")}
          excerpt={t("demo.cards.blog.items.glass.excerpt")}
          coverImage="https://picsum.photos/seed/glassmorphism/400/250"
          author={t("demo.cards.blog.items.glass.author")}
          date={new Date("2024-11-15")}
          readTime={5}
          category={t("demo.cards.blog.items.glass.category")}
          tags={[
            t("demo.cards.blog.tagDesign"),
            t("demo.cards.blog.tagTutorial"),
          ]}
          link="#"
        />
        <BlogCard
          title={t("demo.cards.blog.items.system.title")}
          excerpt={t("demo.cards.blog.items.system.excerpt")}
          coverImage="https://picsum.photos/seed/design-system/400/250"
          author={t("demo.cards.blog.items.system.author")}
          date={new Date("2024-11-10")}
          readTime={8}
          category={t("demo.cards.blog.items.system.category")}
          glow="secondary"
          link="#"
        />
        <BlogCard
          title={t("demo.cards.blog.items.tilt.title")}
          excerpt={t("demo.cards.blog.items.tilt.excerpt")}
          coverImage="https://picsum.photos/seed/tilt-effects/400/250"
          author={t("demo.cards.blog.items.tilt.author")}
          date={new Date("2024-10-12")}
          readTime={7}
          category={t("demo.cards.blog.items.tilt.category")}
          glow="accent"
          link="#"
        />
      </Preview>
    </Section>
  );
};
