import React, { useCallback, useEffect, useRef, useState } from "react";
import { IconButton } from "../IconButton/IconButton";
import {
  ImagePlaceholderIcon,
  ExpandIcon,
  ResetIcon,
  ZoomInIcon,
  ZoomOutIcon,
} from "../Icons";
import { useI18n } from "../LanguageChanger/LanguageChanger";
import { Modal } from "../Modal/Modal";

export interface ImageZoomProps {
  /**
   * Image URL shown in the page
   */
  src: string;
  /**
   * Image URL shown in the lightbox, defaults to src
   */
  fullSrc?: string;
  /**
   * Alternative text
   */
  alt: string;
  /**
   * Caption below the image and in the lightbox
   */
  caption?: React.ReactNode;
  /**
   * Aspect ratio of the thumbnail, for example "16 / 9"
   */
  aspectRatio?: string;
  /**
   * Thumbnail fit
   * @default "cover"
   */
  fit?: "cover" | "contain";
  /**
   * Open the lightbox on click
   * @default true
   */
  zoomable?: boolean;
  /**
   * Highest zoom level in the lightbox
   * @default 4
   */
  maxZoom?: number;
  /**
   * Additional className
   */
  className?: string;
}

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

/**
 * Dara UI ImageZoom - Image that opens in a Modal lightbox with zoom and pan
 *
 * Features:
 * - Glass framed thumbnail with a hover hint and keyboard access
 * - Lightbox built on Modal with focus handling, Escape and backdrop close
 * - Zoom buttons, click to toggle zoom at the pointer and drag to pan
 * - Keyboard shortcuts +, - and 0
 * - Caption in the page and in the lightbox
 * - Placeholder when the image fails to load
 */
export const ImageZoom: React.FC<ImageZoomProps> = ({
  src,
  fullSrc,
  alt,
  caption,
  aspectRatio,
  fit = "cover",
  zoomable = true,
  maxZoom = 4,
  className = "",
}) => {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);
  const [failed, setFailed] = useState(false);
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const imageRef = useRef<HTMLImageElement>(null);
  const drag = useRef({
    active: false,
    moved: false,
    x: 0,
    y: 0,
    start: { x: 0, y: 0 },
  });

  const reset = useCallback(() => {
    setScale(1);
    setPos({ x: 0, y: 0 });
  }, []);

  const limit = useCallback((next: { x: number; y: number }, level: number) => {
    const img = imageRef.current;
    if (!img || level <= 1) return { x: 0, y: 0 };

    const maxX = (img.offsetWidth * (level - 1)) / 2;
    const maxY = (img.offsetHeight * (level - 1)) / 2;
    return { x: clamp(next.x, -maxX, maxX), y: clamp(next.y, -maxY, maxY) };
  }, []);

  const zoomTo = useCallback(
    (level: number) => {
      const next = clamp(level, 1, maxZoom);
      setScale(next);
      setPos((current) => (next === 1 ? { x: 0, y: 0 } : limit(current, next)));
    },
    [limit, maxZoom],
  );

  const close = () => {
    setOpen(false);
    reset();
  };

  // ============================================
  // KEYBOARD
  // ============================================
  useEffect(() => {
    if (!open) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "+" || event.key === "=") zoomTo(scale + 0.5);
      else if (event.key === "-") zoomTo(scale - 0.5);
      else if (event.key === "0") reset();
    };

    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, scale, zoomTo, reset]);

  // ============================================
  // POINTER
  // ============================================
  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture(event.pointerId);
    drag.current = {
      active: true,
      moved: false,
      x: event.clientX,
      y: event.clientY,
      start: pos,
    };
    setDragging(scale > 1);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (!state.active) return;

    const dx = event.clientX - state.x;
    const dy = event.clientY - state.y;
    if (Math.hypot(dx, dy) > 4) state.moved = true;

    if (scale > 1 && state.moved) {
      setPos(limit({ x: state.start.x + dx, y: state.start.y + dy }, scale));
    }
  };

  const onPointerUp = (event: React.PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    state.active = false;
    setDragging(false);
    if (state.moved) return;

    if (scale > 1) {
      reset();
      return;
    }

    const img = imageRef.current;
    if (!img) return;

    const rect = img.getBoundingClientRect();
    const level = Math.min(2.5, maxZoom);
    const dx = event.clientX - (rect.left + rect.width / 2);
    const dy = event.clientY - (rect.top + rect.height / 2);

    setScale(level);
    setPos(limit({ x: -dx * (level - 1), y: -dy * (level - 1) }, level));
  };

  // ============================================
  // RENDER
  // ============================================
  const thumb = failed ? (
    <div
      className="flex h-full w-full items-center justify-center bg-[var(--color-bg-tertiary)] text-[var(--color-text-tertiary)]"
      style={{ minHeight: 160 }}
    >
      <ImagePlaceholderIcon />
    </div>
  ) : (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className="block w-full transition-transform duration-500 group-hover:scale-[1.03]"
      style={{
        height: aspectRatio ? "100%" : "auto",
        objectFit: fit,
      }}
    />
  );

  return (
    <figure className={`m-0 ${className}`}>
      <div
        className="glass group relative overflow-hidden !rounded-[var(--radius-large)]"
        style={aspectRatio ? { aspectRatio } : undefined}
      >
        {zoomable && !failed ? (
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label={`${t("zoom.open")}: ${alt}`}
            className="block h-full w-full cursor-zoom-in overflow-hidden border-0 bg-transparent p-0"
          >
            {thumb}
            <span
              aria-hidden="true"
              className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--glass-border-strong)] bg-[var(--color-bg-elevated)]/70 text-[var(--color-text-primary)] opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
            >
              <ExpandIcon className="h-4 w-4" />
            </span>
          </button>
        ) : (
          thumb
        )}
      </div>

      {caption && (
        <figcaption
          className="mt-2.5 text-center text-sm text-[var(--color-text-tertiary)]"
          dir="auto"
        >
          {caption}
        </figcaption>
      )}

      <Modal
        isOpen={open}
        onClose={close}
        bare
        size="full"
        ariaLabel={alt}
        closeLabel={t("zoom.close")}
      >
        <div className="flex flex-col">
          <div className="flex items-center gap-2 p-3 pe-14">
            <IconButton
              size="sm"
              icon={<ZoomOutIcon />}
              label={t("zoom.zoomOut")}
              disabled={scale <= 1}
              onClick={() => zoomTo(scale - 0.5)}
            />
            <IconButton
              size="sm"
              icon={<ZoomInIcon />}
              label={t("zoom.zoomIn")}
              disabled={scale >= maxZoom}
              onClick={() => zoomTo(scale + 0.5)}
            />
            <IconButton
              size="sm"
              icon={<ResetIcon />}
              label={t("zoom.reset")}
              disabled={scale === 1}
              onClick={reset}
            />
            <span
              className="ms-2 text-xs tabular-nums text-[var(--color-text-tertiary)]"
              dir="ltr"
            >
              {Math.round(scale * 100)}%
            </span>
          </div>

          <div
            className="relative flex select-none items-center justify-center overflow-hidden"
            style={{
              height: "min(72vh, 780px)",
              touchAction: "none",
              cursor: dragging ? "grabbing" : scale > 1 ? "grab" : "zoom-in",
            }}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={() => {
              drag.current.active = false;
              setDragging(false);
            }}
          >
            <img
              ref={imageRef}
              src={fullSrc ?? src}
              alt={alt}
              draggable={false}
              className="max-h-full max-w-full object-contain"
              style={{
                transform: `translate3d(${pos.x}px, ${pos.y}px, 0) scale(${scale})`,
                transition: dragging ? "none" : "transform 220ms ease-out",
              }}
            />
          </div>

          {caption && (
            <p
              className="px-5 py-3 text-center text-sm text-[var(--color-text-secondary)]"
              dir="auto"
            >
              {caption}
            </p>
          )}
        </div>
      </Modal>
    </figure>
  );
};

ImageZoom.displayName = "ImageZoom";
export default ImageZoom;
