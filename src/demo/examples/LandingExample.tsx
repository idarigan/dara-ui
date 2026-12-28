import {
  Badge,
  Button,
  Card,
  CheckIcon,
  GlobeIcon,
  GradientRing,
  NewsletterCTA,
  PackageIcon,
  Price,
  RocketIcon,
  useI18n,
} from "../../index";
import { useDemoPrice } from "../shared/useDemoPrice";

export const LandingExample = () => {
  const { t } = useI18n();
  const { currency, amount } = useDemoPrice();
  const text = (key: string) => t(`demo.site.content.landing.${key}`);

  const features = [
    {
      icon: <PackageIcon className="h-5 w-5" />,
      title: text("featureOneTitle"),
      body: text("featureOneText"),
    },
    {
      icon: <GlobeIcon className="h-5 w-5" />,
      title: text("featureTwoTitle"),
      body: text("featureTwoText"),
    },
    {
      icon: <RocketIcon className="h-5 w-5" />,
      title: text("featureThreeTitle"),
      body: text("featureThreeText"),
    },
  ];

  const plans = [
    {
      name: text("starter"),
      price: 0,
      items: [text("planOne"), text("supportBasic")],
      popular: false,
    },
    {
      name: text("pro"),
      price: 12,
      items: [text("planTwo"), text("supportPriority")],
      popular: true,
    },
    {
      name: text("team"),
      price: 29,
      items: [text("planThree"), text("supportDedicated")],
      popular: false,
    },
  ];

  return (
    <div className="flex flex-col gap-16">
      <section className="relative isolate overflow-hidden rounded-[var(--radius-large)] px-6 py-16 text-center">
        <GradientRing size={260} />
        <Badge variant="secondary" glow>
          {text("badge")}
        </Badge>
        <h2 className="mt-5 font-heading text-4xl md:text-5xl font-bold text-gradient-hero">
          {text("title")}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-[var(--color-text-secondary)]">
          {text("subtitle")}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="gradient" glow="primary">
            {text("primary")}
          </Button>
          <Button variant="glass">{text("secondary")}</Button>
        </div>
      </section>

      <section>
        <h3 className="mb-6 text-center font-heading text-2xl font-bold">
          {text("featuresTitle")}
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} float>
              <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-light)] text-[var(--color-primary)]">
                {feature.icon}
              </span>
              <h4 className="font-heading font-bold">{feature.title}</h4>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                {feature.body}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section>
        <h3 className="mb-6 text-center font-heading text-2xl font-bold">
          {text("pricingTitle")}
        </h3>
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <Card
              key={plan.name}
              float
              glow={plan.popular ? "primary" : ""}
              className="flex flex-col"
            >
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-heading font-bold">{plan.name}</h4>
                {plan.popular && (
                  <Badge size="sm" glow>
                    {text("popular")}
                  </Badge>
                )}
              </div>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-1">
                <Price
                  className="font-heading text-4xl font-bold"
                  value={amount(plan.price)}
                  currency={currency}
                  decimals={0}
                />
                <span className="text-sm text-[var(--color-text-tertiary)]">
                  {text("perMonth")}
                </span>
              </p>
              <ul className="mt-6 flex flex-1 flex-col gap-2">
                {plan.items.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2 text-sm text-[var(--color-text-secondary)]"
                  >
                    <CheckIcon className="h-4 w-4 flex-shrink-0 text-[var(--color-success)]" />
                    {item}
                  </li>
                ))}
              </ul>
              <Button
                className="mt-6"
                fullWidth
                variant={plan.popular ? "primary" : "glass"}
              >
                {text("choose")}
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <NewsletterCTA
        variant="inline"
        onSubscribe={() => new Promise((resolve) => setTimeout(resolve, 800))}
      />
    </div>
  );
};

export default LandingExample;
