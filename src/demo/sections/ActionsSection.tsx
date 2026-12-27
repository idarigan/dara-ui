import {
  Avatar,
  Badge,
  Button,
  ChevronRightIcon,
  RocketIcon,
  Tooltip,
  useI18n,
} from "../../index";
import { Preview, Section } from "../shared/Section";

const buttonVariants = [
  "primary",
  "secondary",
  "accent",
  "gradient",
  "glass",
  "danger",
  "success",
  "outline",
] as const;

const badgeVariants = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
] as const;

const badgeSizes = ["sm", "md", "lg"] as const;

const sizeLabels = { sm: "small", md: "medium", lg: "large" } as const;

const avatarSizes = ["xs", "sm", "md", "lg", "xl"] as const;

const avatarShapes = ["circle", "rounded", "square"] as const;

const avatarStatuses = ["online", "away", "busy", "offline"] as const;

const avatarGlows = ["primary", "secondary", "accent"] as const;

const placements = ["top", "bottom", "left", "right"] as const;

const tooltipVariants = ["glass", "solid", "outline"] as const;

export const ActionsSection = () => {
  const { t } = useI18n();

  return (
    <Section
      id="actions"
      title={t("demo.sections.actions.title")}
      description={t("demo.sections.actions.description")}
    >
      <Preview
        title={t("demo.actions.buttons.variants")}
        code={`<Button variant="gradient" glow="primary">Launch</Button>`}
      >
        {buttonVariants.map((variant) => (
          <Button key={variant} variant={variant}>
            {t(`demo.labels.${variant}`)}
          </Button>
        ))}
      </Preview>

      <Preview title={t("demo.actions.buttons.sizes")}>
        {badgeSizes.map((size) => (
          <Button key={size} size={size}>
            {t(`demo.labels.${sizeLabels[size]}`)}
          </Button>
        ))}
        <Button leftIcon={<RocketIcon />}>
          {t("demo.actions.buttons.launch")}
        </Button>
        <Button
          variant="secondary"
          rightIcon={<ChevronRightIcon className="h-4 w-4 rtl:-scale-x-100" />}
        >
          {t("demo.actions.buttons.next")}
        </Button>
        <Button
          as="a"
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          variant="outline"
        >
          {t("demo.actions.buttons.link")}
        </Button>
        <div className="w-full">
          <Button fullWidth variant="glass">
            {t("demo.actions.buttons.fullWidth")}
          </Button>
        </div>
      </Preview>

      <Preview title={t("demo.actions.buttons.states")}>
        <Button loading>{t("demo.labels.loading")}</Button>
        <Button disabled>{t("demo.labels.disabled")}</Button>
        <Button glow="primary">{t("demo.actions.buttons.glowPrimary")}</Button>
        <Button variant="accent" glow="accent">
          {t("demo.actions.buttons.glowAccent")}
        </Button>
      </Preview>

      <Preview
        title={t("demo.actions.badges.title")}
        code={`<Badge variant="success" glow>Online</Badge>`}
      >
        <div className="flex w-full flex-wrap items-center gap-3">
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant}>
              {t(`demo.labels.${variant}`)}
            </Badge>
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-3">
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant} outline>
              {t(`demo.labels.${variant}`)}
            </Badge>
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-3">
          {badgeVariants.map((variant) => (
            <Badge key={variant} variant={variant} glow>
              {t(`demo.labels.${variant}`)}
            </Badge>
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-3">
          {badgeSizes.map((size) => (
            <Badge key={size} size={size}>
              {t(`demo.labels.${sizeLabels[size]}`)}
            </Badge>
          ))}
        </div>
      </Preview>

      <Preview title={t("demo.actions.avatar.title")}>
        <div className="flex w-full flex-wrap items-center gap-4">
          {avatarSizes.map((size) => (
            <Avatar key={size} size={size} fallbackText="AB" />
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-4">
          {avatarShapes.map((shape) => (
            <Avatar key={shape} shape={shape} fallbackText="AB" bordered />
          ))}
          {avatarStatuses.map((status) => (
            <Avatar key={status} status={status} fallbackText="CD" />
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-4">
          {avatarGlows.map((glow) => (
            <Avatar key={glow} glow={glow} fallbackText="EF" />
          ))}
          <Avatar
            size="lg"
            src="https://i.pravatar.cc/150?img=5"
            glow="accent"
          />
          <Avatar group size="md">
            <Avatar fallbackText="AB" />
            <Avatar fallbackText="CD" />
            <Avatar fallbackText="EF" />
          </Avatar>
        </div>
      </Preview>

      <Preview title={t("demo.actions.avatar.profile")}>
        <div className="flex w-full flex-wrap items-center gap-6">
          <Avatar
            size="hero"
            src="https://i.pravatar.cc/300?img=12"
            glow="primary"
            bordered
            status="online"
          />
          <div className="flex min-w-0 flex-1 flex-col gap-1">
            <h4 className="font-heading text-2xl font-bold text-[var(--color-text-primary)]">
              {t("demo.actions.avatar.name")}
            </h4>
            <p className="text-sm text-[var(--color-primary)]">
              <bdi dir="ltr">@username</bdi>
            </p>
            <p className="mt-1 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {t("demo.actions.avatar.bio")}
            </p>
          </div>
        </div>
      </Preview>

      <Preview title={t("demo.actions.tooltip.title")}>
        <div className="flex w-full flex-wrap items-center gap-3">
          {placements.map((placement) => (
            <Tooltip
              key={placement}
              content={t(`demo.labels.${placement}`)}
              placement={placement}
            >
              <Button size="sm" variant="glass">
                {t(`demo.labels.${placement}`)}
              </Button>
            </Tooltip>
          ))}
        </div>
        <div className="flex w-full flex-wrap items-center gap-3">
          {tooltipVariants.map((variant) => (
            <Tooltip
              key={variant}
              variant={variant}
              content={t("demo.actions.tooltip.hint", {
                variant: t(`demo.labels.${variant}`),
              })}
            >
              <Button size="sm" variant="outline">
                {t(`demo.labels.${variant}`)}
              </Button>
            </Tooltip>
          ))}
        </div>
      </Preview>
    </Section>
  );
};
