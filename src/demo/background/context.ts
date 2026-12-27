import { createContext, useContext } from "react";

// ============================================
// BACKGROUNDS
// ============================================

export const backgroundValues = [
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

export const soundBackgrounds = ["rain", "tetris", "matrix", "globe"];

// ============================================
// CONTEXT
// ============================================

export interface BackgroundSettings {
  background: string;
  cursor: boolean;
  lightning: boolean;
  sound: boolean;
  volume: number;
  opacity: number;
  density: number;
  blur: number;
}

export interface BackgroundContextValue extends BackgroundSettings {
  update: (patch: Partial<BackgroundSettings>) => void;
}

export const defaultSettings: BackgroundSettings = {
  background: "glow",
  cursor: true,
  lightning: false,
  sound: false,
  volume: 50,
  opacity: 30,
  density: 25,
  blur: 10,
};

export const BackgroundContext = createContext<
  BackgroundContextValue | undefined
>(undefined);

export const useBackground = () => {
  const context = useContext(BackgroundContext);
  if (!context) {
    throw new Error("useBackground must be used within a BackgroundProvider");
  }
  return context;
};
