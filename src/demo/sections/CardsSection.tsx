import {
  BlogCard,
  Card,
  CharacterCard,
  MoonIcon,
  ProductCard,
  QuestCard,
  StatsWidget,
  useI18n,
} from "../../index";
import { Preview, Section } from "../Section";

const threeDaysFromNow = new Date(
  Date.now() + 3 * 24 * 60 * 60 * 1000,
).toISOString();

const cardVariants = ["glass", "solid", "outline"] as const;

const glows = ["primary", "secondary", "accent"] as const;

export const CardsSection = () => {
  const { t } = useI18n();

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
          name={t("demo.cards.character.daraName")}
          subtitle={t("demo.cards.character.daraSubtitle")}
          quote={t("demo.cards.character.daraQuote")}
          icon={<MoonIcon className="h-6 w-6" />}
          mbti="INTJ"
          species={t("demo.cards.character.humanCyborg")}
          affiliation={t("demo.cards.character.jediOrder")}
          stats={[
            {
              label: t("demo.cards.character.force"),
              value: 73,
              color: "primary",
            },
            {
              label: t("demo.cards.character.combat"),
              value: 85,
              color: "secondary",
            },
            {
              label: t("demo.cards.character.intelligence"),
              value: 92,
              color: "accent",
            },
          ]}
          glow="primary"
        />
        <div className="md:col-span-1 xl:col-span-2">
          <CharacterCard
            layout="horizontal"
            name={t("demo.cards.character.cipherName")}
            subtitle={t("demo.cards.character.cipherSubtitle")}
            quote={t("demo.cards.character.cipherQuote")}
            portrait="https://i.pravatar.cc/150?img=33"
            mbti="INTP"
            species={t("demo.cards.character.cyborg")}
            affiliation={t("demo.cards.character.netwatch")}
            traits={["INTP", t("demo.cards.character.cyborg")]}
            stats={[
              {
                label: t("demo.cards.character.hacking"),
                value: 95,
                color: "secondary",
              },
              {
                label: t("demo.cards.character.stealth"),
                value: 78,
                color: "accent",
              },
              {
                label: t("demo.cards.character.agility"),
                value: 64,
                color: "warning",
              },
              {
                label: t("demo.cards.character.wisdom"),
                value: 71,
                color: "success",
              },
            ]}
            glow="secondary"
          />
        </div>
      </Preview>

      <Preview title={t("demo.cards.stats.title")} grid>
        <StatsWidget
          title={t("demo.cards.stats.force")}
          glow="secondary"
          stats={[
            {
              label: t("demo.cards.character.force"),
              value: 73,
              color: "primary",
              trend: 12,
            },
            {
              label: t("demo.cards.character.combat"),
              value: 85,
              color: "secondary",
              trend: 8,
            },
            {
              label: t("demo.cards.character.wisdom"),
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
        code={`<ProductCard title="Holocron" price={149.99} link="/products/holocron" />`}
      >
        <ProductCard
          title={t("demo.cards.product.items.cyberpunk.title")}
          price={79.99}
          image="https://picsum.photos/seed/cyberpunk/300/300"
          description={t("demo.cards.product.items.cyberpunk.description")}
          rating={4.5}
          reviewCount={128}
          category={t("demo.cards.product.items.cyberpunk.category")}
          badge={t("demo.cards.product.limited")}
          badgeVariant="danger"
          link="#"
        />
        <ProductCard
          title={t("demo.cards.product.items.holocron.title")}
          price={149.99}
          originalPrice={199.99}
          onSale
          image="https://picsum.photos/seed/holocron/300/300"
          description={t("demo.cards.product.items.holocron.description")}
          rating={5}
          reviewCount={89}
          category={t("demo.cards.product.items.holocron.category")}
          glow="primary"
          link="#"
        />
        <ProductCard
          title={t("demo.cards.product.items.controller.title")}
          price={59.99}
          image="https://picsum.photos/seed/controller/300/300"
          description={t("demo.cards.product.items.controller.description")}
          rating={4}
          reviewCount={203}
          category={t("demo.cards.product.items.controller.category")}
          inStock={false}
          link="#"
        />
      </Preview>

      <Preview title={t("demo.cards.product.layouts")} grid>
        <div className="md:col-span-2">
          <ProductCard
            layout="horizontal"
            title={t("demo.cards.product.items.holocron.title")}
            price={149.99}
            originalPrice={199.99}
            onSale
            image="https://picsum.photos/seed/holocron-wide/300/300"
            description={t("demo.cards.product.items.holocron.description")}
            rating={5}
            reviewCount={89}
            category={t("demo.cards.product.items.holocron.category")}
            glow="accent"
            link="#"
          />
        </div>
        <div className="flex flex-col gap-4">
          <ProductCard
            layout="compact"
            title={t("demo.cards.product.items.shard.title")}
            price={24.99}
            image="https://picsum.photos/seed/shard/100/100"
            glow="secondary"
          />
          <ProductCard
            layout="compact"
            title={t("demo.cards.product.items.controller.title")}
            price={59.99}
            image="https://picsum.photos/seed/controller-compact/100/100"
            inStock={false}
          />
        </div>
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
      </Preview>

      <Preview title={t("demo.cards.blog.layouts")} grid>
        <div className="md:col-span-2">
          <BlogCard
            featured
            title={t("demo.cards.blog.items.cyberpunk.title")}
            excerpt={t("demo.cards.blog.items.cyberpunk.excerpt")}
            coverImage="https://picsum.photos/seed/cyberpunk-aesthetic/800/400"
            author={t("demo.cards.blog.items.cyberpunk.author")}
            date={new Date("2024-10-28")}
            readTime={6}
            category={t("demo.cards.blog.items.cyberpunk.category")}
            glow="accent"
            link="#"
          />
        </div>
        <div className="col-span-full">
          <BlogCard
            layout="horizontal"
            title={t("demo.cards.blog.items.tilt.title")}
            excerpt={t("demo.cards.blog.items.tilt.excerpt")}
            coverImage="https://picsum.photos/seed/tilt-effects/400/250"
            author={t("demo.cards.blog.items.tilt.author")}
            date={new Date("2024-10-12")}
            readTime={7}
            category={t("demo.cards.blog.items.tilt.category")}
            glow="primary"
            link="#"
          />
        </div>
      </Preview>
    </Section>
  );
};
