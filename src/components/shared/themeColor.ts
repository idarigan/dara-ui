// ============================================
// THEME COLOR
// ============================================

// Canvas cannot read CSS variables, so the browser resolves them here
let probe: HTMLSpanElement | null = null;
let scratch: CanvasRenderingContext2D | null = null;

const computeColor = (value: string): string => {
  if (!probe) {
    probe = document.createElement("span");
    probe.style.display = "none";
  }
  if (!probe.isConnected) document.body.appendChild(probe);

  probe.style.color = "";
  probe.style.color = value;
  return getComputedStyle(probe).color || value;
};

const getScratch = () => {
  if (!scratch) {
    const canvas = document.createElement("canvas");
    canvas.width = 1;
    canvas.height = 1;
    scratch = canvas.getContext("2d", { willReadFrequently: true });
  }
  return scratch;
};

/**
 * Any CSS color, variable or color function as [r, g, b]
 */
export const themeRgb = (value: string): number[] => {
  const context = getScratch();
  if (!context) return [0, 0, 0];

  context.clearRect(0, 0, 1, 1);
  context.fillStyle = computeColor(value.trim());
  context.fillRect(0, 0, 1, 1);
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data;
  return [r, g, b];
};

/**
 * Same as themeRgb, as an rgb() string
 */
export const themeColor = (value: string): string => {
  const [r, g, b] = themeRgb(value);
  return `rgb(${r}, ${g}, ${b})`;
};
