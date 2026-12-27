import { useEffect, useState } from "react";

// ============================================
// FONTS
// ============================================

const FONTS = {
  rtl: ['400 1em "Vazirmatn"', '700 1em "Kook"'],
  ltr: ['400 1em "Inter"', '700 1em "Space Grotesk"'],
};

const TIMEOUT = 1800;

/**
 * useBoot - True once the fonts of the current direction are ready
 *
 * Features:
 * - Loads only the heading and body fonts the page direction needs
 * - Gives up after a short timeout, so a slow network never blocks the page
 * - Safe when the font API is missing
 */
export const useBoot = (dir: "ltr" | "rtl") => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      setReady(true);
    };

    const timer = window.setTimeout(finish, TIMEOUT);

    if (!document.fonts) {
      finish();
    } else {
      Promise.all(FONTS[dir].map((font) => document.fonts.load(font)))
        .catch(() => undefined)
        .then(finish);
    }

    return () => window.clearTimeout(timer);
  }, [dir]);

  return ready;
};
