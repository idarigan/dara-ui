import React, { createContext, useContext, useMemo, useState } from "react";
import {
  AuroraBlobs,
  CustomCursor,
  Dropdown,
  GlowBackdrop,
  Globe,
  Matrix,
  Particles,
  Rain,
  Range,
  Switch,
  Tetris,
  Topography,
  useI18n,
} from "../index";

// ============================================
// BACKGROUNDS
// ============================================

const backgroundValues = [
  "topography",
  "particles",
  "rain",
  "tetris",
  "matrix",
  "globe",
  "aurora",
  "glow",
  "none",
] as const;

const soundBackgrounds = ["rain", "tetris", "matrix", "globe"];

// ============================================
// BACKGROUND MAPPING
// ============================================

const toLineCount = (density: number) => Math.round(6 + (density / 100) * 34);

const toParticleCount = (density: number) => Math.round(200 + density * 5);

const toRainCount = (density: number) => Math.round(60 + density * 7);

const toTetrisCount = (density: number) => Math.round(8 + density * 0.4);

const toMatrixDensity = (density: number) => 0.15 + density * 0.008;

const toGlobeCount = (density: number) => Math.round(3200 + density * 60);

const toAuroraSizes = (density: number): [number, number, number] => {
  const scale = 0.6 + density * 0.012;
  return [
    Math.round(500 * scale),
    Math.round(400 * scale),
    Math.round(350 * scale),
  ];
};

const toAuroraBlur = (value: number) => 80 + value;

const toAuroraOpacity = (value: number) => Math.min(1, (value / 100) * 2.5);

const toGlowIntensity = (density: number) => 0.1 + density * 0.005;

const toBlur = (value: number) => Math.round(value * 0.2);

// ============================================
// CONTEXT
// ============================================

interface BackgroundSettings {
  background: string;
  cursor: boolean;
  lightning: boolean;
  sound: boolean;
  volume: number;
  opacity: number;
  density: number;
  blur: number;
}

interface BackgroundContextValue extends BackgroundSettings {
  update: (patch: Partial<BackgroundSettings>) => void;
}

const defaultSettings: BackgroundSettings = {
  background: "topography",
  cursor: true,
  lightning: false,
  sound: false,
  volume: 50,
  opacity: 30,
  density: 25,
  blur: 10,
};

const BackgroundContext = createContext<BackgroundContextValue | undefined>(
  undefined,
);

export const BackgroundProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [settings, setSettings] = useState(defaultSettings);

  const value = useMemo(
    () => ({
      ...settings,
      update: (patch: Partial<BackgroundSettings>) =>
        setSettings((prev) => ({ ...prev, ...patch })),
    }),
    [settings],
  );

  return (
    <BackgroundContext.Provider value={value}>
      {children}
    </BackgroundContext.Provider>
  );
};

export const useBackground = () => {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error("useBackground must be used within a BackgroundProvider");
  }
  return context;
};

// ============================================
// LAYER
// ============================================

export const BackgroundLayer = () => {
  const {
    background,
    cursor,
    lightning,
    sound,
    volume,
    opacity,
    density,
    blur,
  } = useBackground();

  return (
    <>
      {background === "topography" && (
        <Topography
          opacity={opacity / 100}
          lineCount={toLineCount(density)}
          blur={toBlur(blur)}
        />
      )}
      {background === "particles" && (
        <Particles
          opacity={opacity / 100}
          count={toParticleCount(density)}
          blur={toBlur(blur)}
        />
      )}
      {background === "rain" && (
        <Rain
          opacity={opacity / 100}
          count={toRainCount(density)}
          blur={toBlur(blur)}
          lightning={lightning}
          sound={sound}
          volume={volume / 100}
        />
      )}
      {background === "tetris" && (
        <Tetris
          opacity={opacity / 100}
          count={toTetrisCount(density)}
          blur={toBlur(blur)}
          sound={sound}
          volume={volume / 100}
        />
      )}
      {background === "matrix" && (
        <Matrix
          opacity={opacity / 100}
          density={toMatrixDensity(density)}
          blur={toBlur(blur)}
          sound={sound}
          volume={volume / 100}
        />
      )}
      {background === "globe" && (
        <Globe
          opacity={opacity / 100}
          count={toGlobeCount(density)}
          blur={toBlur(blur)}
          sound={sound}
          volume={volume / 100}
        />
      )}
      {background === "aurora" && (
        <div style={{ opacity: toAuroraOpacity(opacity) }}>
          <AuroraBlobs
            sizes={toAuroraSizes(density)}
            blur={toAuroraBlur(blur)}
          />
        </div>
      )}
      {background === "glow" && (
        <GlowBackdrop
          opacity={opacity / 100}
          intensity={toGlowIntensity(density)}
          blur={toBlur(blur)}
        />
      )}
      {cursor && <CustomCursor />}
    </>
  );
};

// ============================================
// CONTROLS
// ============================================

interface BackgroundControlsProps {
  framed?: boolean;
  className?: string;
}

export const BackgroundControls: React.FC<BackgroundControlsProps> = ({
  framed = true,
  className = "",
}) => {
  const { t } = useI18n();
  const {
    background,
    cursor,
    lightning,
    sound,
    volume,
    opacity,
    density,
    blur,
    update,
  } = useBackground();

  const hasSound = soundBackgrounds.includes(background);

  const backgrounds = useMemo(
    () =>
      backgroundValues.map((value) => ({
        value,
        label: t(`demo.backgrounds.${value}`),
      })),
    [t],
  );

  return (
    <div
      className={`
        ${framed ? "glass p-5" : ""}
        flex flex-wrap items-end justify-center gap-6 hover:z-20 focus-within:z-20
        ${className}
      `}
    >
      <Dropdown
        label={t("demo.controls.background")}
        options={backgrounds}
        value={background}
        onChange={(value) => update({ background: value })}
      />
      <div className="hidden md:block">
        <Switch
          label={t("demo.controls.customCursor")}
          checked={cursor}
          onCheckedChange={(value) => update({ cursor: value })}
          glow
        />
      </div>
      {background === "rain" && (
        <Switch
          label={t("demo.controls.lightning")}
          checked={lightning}
          onCheckedChange={(value) => update({ lightning: value })}
          glow
        />
      )}
      {hasSound && (
        <>
          <Switch
            label={t("demo.controls.sound")}
            checked={sound}
            onCheckedChange={(value) => update({ sound: value })}
            glow
          />
          {sound && (
            <Range
              label={t("demo.controls.volume")}
              value={volume}
              onChange={(value) => update({ volume: value })}
              min={0}
              max={100}
              color="accent"
              fullWidth={false}
              className="w-44"
            />
          )}
        </>
      )}
      {background !== "none" && (
        <>
          <Range
            label={t("demo.controls.opacity")}
            value={opacity}
            onChange={(value) => update({ opacity: value })}
            min={0}
            max={100}
            fullWidth={false}
            className="w-44"
          />
          <Range
            label={t("demo.controls.density")}
            value={density}
            onChange={(value) => update({ density: value })}
            min={0}
            max={100}
            color="secondary"
            fullWidth={false}
            className="w-44"
          />
          <Range
            label={t("demo.controls.blur")}
            value={blur}
            onChange={(value) => update({ blur: value })}
            min={0}
            max={100}
            color="warning"
            fullWidth={false}
            className="w-44"
          />
        </>
      )}
    </div>
  );
};
