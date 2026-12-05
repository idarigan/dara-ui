import React from "react";
import { backgroundLayerStyle } from "../shared/backgroundLayer";

export interface AuroraBlobsProps {
  /**
   * Colors for the three blobs
   * @default ["color-mix(in srgb, var(--color-primary) 25%, transparent)", ...]
   */
  colors?: [string, string, string];
  /**
   * Sizes for the three blobs in pixels
   * @default [500, 400, 350]
   */
  sizes?: [number, number, number];
  /**
   * Blur of each blob in pixels
   * @default 120
   */
  blur?: number;
  /**
   * Additional className
   */
  className?: string;
}

/**
 * Dara UI AuroraBlobs - Animated gradient blob background
 *
 * Features:
 * - Three animated gradient blobs
 * - Smooth drifting animation
 * - Theme-aware colors
 * - Configurable blur amount
 * - Used as a subtle atmospheric background effect
 */
export const AuroraBlobs: React.FC<AuroraBlobsProps> = ({
  colors = [
    "color-mix(in srgb, var(--color-primary) 25%, transparent)",
    "color-mix(in srgb, var(--color-secondary) 20%, transparent)",
    "color-mix(in srgb, var(--color-accent) 18%, transparent)",
  ],
  sizes = [500, 400, 350],
  blur = 120,
  className = "",
}) => {
  const blobPositions = [
    { top: "-150px", left: "-100px", animDuration: "20s" },
    {
      top: "50%",
      right: "-120px",
      animDuration: "25s",
      animDirection: "reverse",
    },
    { bottom: "-100px", left: "30%", animDuration: "22s" },
  ];

  return (
    <div className={className} style={{ ...backgroundLayerStyle, zIndex: 0 }}>
      <style>{`
        @keyframes drift {
          0%,
          100% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          33% {
            transform: translate3d(60px, -40px, 0) scale(1.08);
          }
          66% {
            transform: translate3d(-40px, 50px, 0) scale(0.94);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .aurora-blob {
            animation: none !important;
          }
        }
      `}</style>
      {blobPositions.map((pos, index) => (
        <div
          key={index}
          className="aurora-blob absolute rounded-full opacity-35"
          style={{
            width: sizes[index],
            height: sizes[index],
            background: colors[index],
            filter: blur > 0 ? `blur(${blur}px)` : undefined,
            top: pos.top,
            left: pos.left,
            right: pos.right as string | undefined,
            bottom: pos.bottom as string | undefined,
            animationDuration: pos.animDuration,
            animationDirection: pos.animDirection as "reverse" | undefined,
            animationName: "drift",
            animationIterationCount: "infinite",
            animationTimingFunction: "ease-in-out",
          }}
        />
      ))}
    </div>
  );
};

AuroraBlobs.displayName = "AuroraBlobs";
export default AuroraBlobs;
