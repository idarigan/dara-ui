import { useEffect, useLayoutEffect } from "react";

// ============================================
// ISO LAYOUT EFFECT
// ============================================

export const useIsoLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;
