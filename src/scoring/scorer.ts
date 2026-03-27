import { getContrastRatio } from '../utils/color.js';

export interface ScoreData {
  contrast: number;
  balance: number;
  colorHarmony: number;
  density: number;
  overlapPenalty: number;
  finalScore: number;
}

export function scoreSVG(svg: string, baseColors: string[]): ScoreData {
  // Approximate extracting colors used in elements
  const fills = Array.from(svg.matchAll(/fill="([^"]+)"/g)).map(m => m[1]).filter(c => c.startsWith('#'));
  const bgMatch = svg.match(/<rect[^>]+fill="([^"]+)"/);
  const bgColor = bgMatch ? bgMatch[1] : fills[0] || baseColors[0];
  
  // Contrast Score
  // Average contrast ratio between background and other filled elements
  let totalContrast = 0;
  let countContrast = 0;
  for (const fill of fills) {
    if (fill !== bgColor && fill.startsWith('#')) {
      const cr = getContrastRatio(bgColor, fill);
      totalContrast += cr;
      countContrast++;
    }
  }
  const avgContrast = countContrast > 0 ? totalContrast / countContrast : 4.5; // fallback
  // Normalize contrast to 0-1 (e.g., ratio of 21 is max, but normally >=7 is great)
  const contrastScore = Math.min(1, avgContrast / 7);

  // Density & Overlap
  // Count elements roughly to measure density and overlap
  const elementCount = (svg.match(/<(path|circle|rect|polygon)[^>]*>/g) || []).length;
  // Let's say optimal element count is 5-20. Too many = high density and high overlap penalty.
  const densityScore = elementCount <= 2 ? 0.3 : elementCount <= 10 ? 0.8 : elementCount <= 25 ? 1.0 : 0.6;
  const overlapPenalty = elementCount > 15 ? Math.min(1, (elementCount - 15) * 0.05) : 0;

  // Balance
  // Balance is generally okay if nodes are distributed... Without DOM, we approximate based on random chance 
  // and type of elements. In procedural generation, assuming true randomness gives roughly 0.6-0.9 balance.
  // We'll give a random approximation that favors a healthy element count.
  const balanceScore = elementCount > 3 && elementCount < 30 ? 0.8 : 0.4;

  // Color Harmony Score
  // Harmony is better if we use a subset of base colors and avoid pure rainbow randomness.
  const uniqueColors = new Set(fills).size;
  let harmonyScore = 0.5;
  if (uniqueColors >= 2 && uniqueColors <= 4) harmonyScore = 1.0;
  else if (uniqueColors === 1) harmonyScore = 0.7; // monochromatic is okay, but lacks depth
  else if (uniqueColors > 4) harmonyScore = 0.6;   // too many colors can clash

  // Final score combinator
  const finalScore = 
    (contrastScore * 0.3) +
    (balanceScore * 0.2) +
    (harmonyScore * 0.2) +
    (densityScore * 0.2) -
    (overlapPenalty * 0.3);

  return {
    contrast: contrastScore,
    balance: balanceScore,
    colorHarmony: harmonyScore,
    density: densityScore,
    overlapPenalty,
    finalScore: Math.max(0, Math.min(1, finalScore))
  };
}
