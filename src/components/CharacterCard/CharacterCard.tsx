import React, { useRef, useState } from "react";
import { AvatarIcon } from "../Icons";
import { useHoverPop } from "../../hooks/useHoverPop";
import { useTilt } from "../../hooks/useTilt";

export type CharacterTone =
  | "primary"
  | "secondary"
  | "accent"
  | "success"
  | "danger"
  | "warning"
  | (string & Record<never, never>);

export interface CharacterStat {
  /**
   * Stat label
   */
  label: string;
  /**
   * Stat value
   */
  value: number;
  /**
   * Highest possible value
   * @default 100
   */
  max?: number;
  /**
   * Theme color name or any CSS color, defaults to the card color
   */
  color?: CharacterTone;
}

export interface CharacterDetail {
  /**
   * Detail label
   */
  label: string;
  /**
   * Detail value
   */
  value: React.ReactNode;
  /**
   * Icon before the label
   */
  icon?: React.ReactNode;
}

export interface CharacterCardProps {
  /**
   * Character name
   */
  name: string;
  /**
   * Line under the name
   */
  subtitle?: string;
  /**
   * Quote shown beside an accent line
   */
  quote?: string;
  /**
   * Portrait image URL
   */
  portrait?: string;
  /**
   * Icon shown when there is no portrait
   */
  icon?: React.ReactNode;
  /**
   * Rank shown on the portrait, for example "S"
   */
  rank?: string;
  /**
   * Level number shown on the portrait
   */
  level?: number;
  /**
   * Word before the level number
   * @default "LV"
   */
  levelLabel?: string;
  /**
   * Card color, a theme color name or any CSS color
   * @default "primary"
   */
  color?: CharacterTone;
  /**
   * Label and value pairs, shown in two columns
   */
  details?: CharacterDetail[];
  /**
   * Short chips
   */
  traits?: string[];
  /**
   * Stats
   */
  stats?: CharacterStat[];
  /**
   * How the stats are drawn, radar needs three stats or more
   * @default "radar" with three stats or more, otherwise "bars"
   */
  statsView?: "radar" | "bars" | "rings";
  /**
   * Heading above the stats
   */
  statsTitle?: React.ReactNode;
  /**
   * Portrait above the content or beside it
   * @default "vertical"
   */
  layout?: "vertical" | "horizontal";
  /**
   * Foil shine that follows the pointer
   * @default true
   */
  holo?: boolean;
  /**
   * Extra content on the top end of the portrait
   */
  badge?: React.ReactNode;
  /**
   * Content at the bottom of the card
   */
  footer?: React.ReactNode;
  /**
   * Click callback, makes the card behave as a button
   */
  onClick?: () => void;
  /**
   * Additional className
   */
  className?: string;
}

// ============================================
// HELPERS
// ============================================

const TONES = [
  "primary",
  "secondary",
  "accent",
  "success",
  "danger",
  "warning",
];

const toneColor = (tone: string) =>
  TONES.includes(tone) ? `var(--color-${tone})` : tone;

const ratio = (stat: CharacterStat) =>
  Math.min(1, Math.max(0, stat.value / (stat.max ?? 100)));

// ============================================
// STATS
// ============================================

const Radar: React.FC<{ stats: CharacterStat[]; color: string }> = ({
  stats,
  color,
}) => {
  const count = stats.length;
  const center = 100;
  const radius = 64;

  const point = (index: number, scale: number) => {
    const angle = -Math.PI / 2 + (index * 2 * Math.PI) / count;
    return [
      center + Math.cos(angle) * radius * scale,
      center + Math.sin(angle) * radius * scale,
    ];
  };

  const outline = (scale: number) =>
    stats.map((_, i) => point(i, scale).join(",")).join(" ");

  const shape = stats.map((s, i) => point(i, ratio(s)).join(",")).join(" ");

  return (
    <svg
      viewBox="-24 0 248 200"
      className="mx-auto w-full max-w-[240px]"
      role="img"
      aria-label={stats.map((s) => `${s.label} ${s.value}`).join(", ")}
    >
      {[0.25, 0.5, 0.75, 1].map((scale) => (
        <polygon
          key={scale}
          points={outline(scale)}
          fill="none"
          stroke="var(--color-border-secondary)"
          strokeWidth={1}
        />
      ))}
      {stats.map((_, i) => {
        const [x, y] = point(i, 1);
        return (
          <line
            key={i}
            x1={center}
            y1={center}
            x2={x}
            y2={y}
            stroke="var(--color-border-secondary)"
            strokeWidth={1}
          />
        );
      })}
      <polygon
        points={shape}
        strokeWidth={2}
        strokeLinejoin="round"
        style={{
          fill: `color-mix(in srgb, ${color} 28%, transparent)`,
          stroke: color,
        }}
      />
      {stats.map((s, i) => {
        const [x, y] = point(i, ratio(s));
        const [lx, ly] = point(i, 1.24);
        const cos = Math.cos(-Math.PI / 2 + (i * 2 * Math.PI) / count);

        return (
          <g key={`${s.label}-${i}`}>
            <circle cx={x} cy={y} r={3} style={{ fill: color }} />
            <text
              x={lx}
              y={ly}
              fontSize={9}
              dominantBaseline="middle"
              textAnchor={cos > 0.3 ? "start" : cos < -0.3 ? "end" : "middle"}
              style={{ fill: "var(--color-text-secondary)" }}
            >
              {s.label}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

const Bars: React.FC<{ stats: CharacterStat[]; color: string }> = ({
  stats,
  color,
}) => (
  <ul className="m-0 flex list-none flex-col gap-2.5 p-0">
    {stats.map((s, i) => {
      const tone = s.color ? toneColor(s.color) : color;

      return (
        <li key={`${s.label}-${i}`}>
          <div className="mb-1 flex justify-between gap-2 text-[11px] text-[var(--color-text-secondary)]">
            <span className="truncate" dir="auto">
              {s.label}
            </span>
            <span className="tabular-nums" dir="ltr">
              {s.value}
            </span>
          </div>
          <div
            role="progressbar"
            aria-label={s.label}
            aria-valuenow={s.value}
            aria-valuemin={0}
            aria-valuemax={s.max ?? 100}
            className="h-1.5 overflow-hidden rounded-full bg-[var(--color-bg-tertiary)]"
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${ratio(s) * 100}%`,
                background: `linear-gradient(90deg, color-mix(in srgb, ${tone} 60%, black), ${tone})`,
                transition: "width 0.8s ease",
              }}
            />
          </div>
        </li>
      );
    })}
  </ul>
);

const Rings: React.FC<{ stats: CharacterStat[]; color: string }> = ({
  stats,
  color,
}) => {
  const size = 52;
  const stroke = 4;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="flex flex-wrap justify-center gap-3">
      {stats.map((s, i) => {
        const tone = s.color ? toneColor(s.color) : color;

        return (
          <div
            key={`${s.label}-${i}`}
            className="flex w-16 flex-col items-center gap-1"
            role="img"
            aria-label={`${s.label}: ${s.value}`}
          >
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke="var(--color-border-secondary)"
                strokeWidth={stroke}
              />
              <circle
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={tone}
                strokeWidth={stroke}
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - ratio(s))}
                transform={`rotate(-90 ${size / 2} ${size / 2})`}
                style={{ transition: "stroke-dashoffset 0.8s ease" }}
              />
              <text
                x="50%"
                y="50%"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize={12}
                fontWeight={700}
                style={{ fill: "var(--color-text-primary)" }}
              >
                {s.value}
              </text>
            </svg>
            <span
              className="max-w-full truncate text-[9px] uppercase tracking-wider text-[var(--color-text-secondary)]"
              dir="auto"
            >
              {s.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

/**
 * Dara UI CharacterCard - Collectible character card
 *
 * Features:
 * - Portrait or icon on a gradient built from the card color, with rank and level chips
 * - Any theme color name or CSS color as the card color
 * - Details, traits, quote, footer and an extra badge slot
 * - Stats as a radar, bars or rings
 * - Foil shine and 3D tilt that follow the pointer without re-rendering
 * - Vertical or horizontal layout
 * - Clickable with keyboard support
 */
export const CharacterCard: React.FC<CharacterCardProps> = ({
  name,
  subtitle,
  quote,
  portrait,
  icon,
  rank,
  level,
  levelLabel = "LV",
  color = "primary",
  details = [],
  traits = [],
  stats = [],
  statsView,
  statsTitle,
  layout = "vertical",
  holo = true,
  badge,
  footer,
  onClick,
  className = "",
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);
  const tone = toneColor(color);
  const horizontal = layout === "horizontal";
  const view = statsView ?? (stats.length >= 3 ? "radar" : "bars");

  useHoverPop(ref);
  useTilt(ref, { max: 7, scale: 1.02, perspective: 900 });

  return (
    <div
      ref={ref}
      className={`glass float-card group relative flex gap-4 p-3 ${horizontal ? "flex-col sm:flex-row" : "flex-col"} ${onClick ? "cursor-pointer" : ""} ${className}`}
      style={
        {
          "--cc": tone,
          borderColor:
            "color-mix(in srgb, var(--cc) 45%, var(--glass-border-strong))",
          boxShadow:
            "0 0 28px color-mix(in srgb, var(--cc) 20%, transparent), inset 0 1px 0 var(--glass-highlight)",
        } as React.CSSProperties
      }
      onClick={onClick}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      aria-label={onClick ? name : undefined}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
    >
      {holo && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[3] rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(240px circle at var(--x, 50%) var(--y, 50%), color-mix(in srgb, white 20%, transparent), transparent 60%), linear-gradient(115deg, transparent 30%, color-mix(in srgb, var(--cc) 22%, transparent) 48%, transparent 66%)",
          }}
        />
      )}

      {/* Portrait */}
      <div
        className={`relative z-[1] isolate overflow-hidden rounded-[var(--radius-md)] ${horizontal ? "aspect-[5/6] sm:w-44 sm:flex-shrink-0 sm:self-start" : "aspect-[5/6]"}`}
        style={{
          background:
            "linear-gradient(160deg, color-mix(in srgb, var(--cc) 40%, var(--color-bg-tertiary)), var(--color-bg-tertiary) 80%)",
        }}
      >
        {portrait && !failed ? (
          <img
            src={portrait}
            alt={name}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center [&>svg]:h-20 [&>svg]:w-20"
            style={{ color: "var(--cc)" }}
          >
            {icon ?? <AvatarIcon className="h-20 w-20" />}
          </div>
        )}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, color-mix(in srgb, var(--color-bg-primary) 88%, transparent), transparent 58%)",
          }}
        />
        <div className="absolute inset-x-2.5 top-2.5 flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {rank && (
              <span
                className="rounded-full px-2.5 py-0.5 font-heading text-xs font-bold"
                style={{
                  background: "var(--cc)",
                  color: "var(--color-bg-primary)",
                }}
              >
                {rank.toUpperCase()}
              </span>
            )}
            {level != null && (
              <span className="rounded-full border border-[var(--glass-border-strong)] bg-[var(--glass-bg)] px-2 py-0.5 font-mono text-[10px] text-[var(--color-text-primary)] backdrop-blur-sm">
                {levelLabel} {level}
              </span>
            )}
          </div>
          {badge}
        </div>
        <div className="absolute inset-x-3 bottom-3">
          <h4
            className="font-heading text-xl font-bold leading-tight text-[var(--color-text-primary)]"
            dir="auto"
          >
            {name}
          </h4>
          {subtitle && (
            <p
              className="mt-0.5 truncate font-mono text-xs"
              style={{ color: "var(--cc)" }}
              dir="auto"
            >
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-[1] flex min-w-0 flex-1 flex-col gap-4 px-1 pb-1">
        {quote && (
          <p
            className="border-s-2 ps-3 text-sm italic leading-relaxed text-[var(--color-text-secondary)]"
            style={{ borderColor: "var(--cc)" }}
            dir="auto"
          >
            {quote}
          </p>
        )}

        {details.length > 0 && (
          <dl className="m-0 grid grid-cols-2 gap-x-4 gap-y-2.5">
            {details.map((detail) => (
              <div key={detail.label} className="min-w-0">
                <dt className="flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]">
                  {detail.icon}
                  <span className="truncate">{detail.label}</span>
                </dt>
                <dd
                  className="m-0 truncate text-sm font-medium text-[var(--color-text-primary)]"
                  dir="auto"
                >
                  {detail.value}
                </dd>
              </div>
            ))}
          </dl>
        )}

        {traits.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {traits.map((trait) => (
              <span
                key={trait}
                className="rounded-full border px-2.5 py-0.5 text-xs"
                style={{
                  color: "var(--cc)",
                  borderColor: "color-mix(in srgb, var(--cc) 40%, transparent)",
                  background: "color-mix(in srgb, var(--cc) 10%, transparent)",
                }}
                dir="auto"
              >
                {trait}
              </span>
            ))}
          </div>
        )}

        {stats.length > 0 && (
          <div className="border-t border-[var(--color-border-secondary)] pt-4">
            {statsTitle && (
              <p
                className="mb-3 font-mono text-[10px] uppercase tracking-wider text-[var(--color-text-tertiary)]"
                dir="auto"
              >
                {statsTitle}
              </p>
            )}
            {view === "radar" && stats.length >= 3 ? (
              <Radar stats={stats} color={tone} />
            ) : view === "rings" ? (
              <Rings stats={stats} color={tone} />
            ) : (
              <Bars stats={stats} color={tone} />
            )}
          </div>
        )}

        {footer && <div className="mt-auto">{footer}</div>}
      </div>
    </div>
  );
};

CharacterCard.displayName = "CharacterCard";
export default CharacterCard;
