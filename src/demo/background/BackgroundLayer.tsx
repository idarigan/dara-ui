import { Suspense, lazy } from "react";
import { CustomCursor, GlowBackdrop } from "../../index";
import { useBackground } from "./context";

// ============================================
// LAZY BACKGROUNDS
// ============================================

// Only the chosen background is downloaded
const Topography = lazy(() =>
  import("../../components/Topography/Topography").then((m) => ({
    default: m.Topography,
  })),
);
const Particles = lazy(() =>
  import("../../components/Particles/Particles").then((m) => ({
    default: m.Particles,
  })),
);
const Rain = lazy(() =>
  import("../../components/Rain/Rain").then((m) => ({ default: m.Rain })),
);
const Tetris = lazy(() =>
  import("../../components/Tetris/Tetris").then((m) => ({ default: m.Tetris })),
);
const Matrix = lazy(() =>
  import("../../components/Matrix/Matrix").then((m) => ({ default: m.Matrix })),
);
const Globe = lazy(() =>
  import("../../components/Globe/Globe").then((m) => ({ default: m.Globe })),
);
const AuroraBlobs = lazy(() =>
  import("../../components/AuroraBlobs/AuroraBlobs").then((m) => ({
    default: m.AuroraBlobs,
  })),
);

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
      <Suspense fallback={null}>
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
      </Suspense>
      {cursor && <CustomCursor />}
    </>
  );
};
