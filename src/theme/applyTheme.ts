import { hexToRgb, rgbToHsl, hslToRgb, rgbToHex } from '../utils/color.js';
import { RandomGenerator } from '../utils/random.js';

export type ThemeMode = "light" | "dark" | "pastel" | "neon" | "minimal";

export interface ProcessedTheme {
  colors: string[];
  effects: 'glow' | 'none';
  complexityModifier: number;
}

function adjustColorParams(hex: string, sMod: number, lMod: number): string {
  const rgb = hexToRgb(hex);
  const hsl = rgbToHsl(rgb);
  hsl.s = Math.max(0, Math.min(1, hsl.s * sMod));
  hsl.l = Math.max(0, Math.min(1, hsl.l * lMod));
  const newRgb = hslToRgb(hsl);
  return rgbToHex(newRgb.r, newRgb.g, newRgb.b);
}

export function applyTheme(colors: string[], theme?: ThemeMode, rng?: RandomGenerator): ProcessedTheme {
  const result: ProcessedTheme = {
    colors: [...colors],
    effects: 'none',
    complexityModifier: 1.0
  };

  if (!theme) return result;

  switch (theme) {
    case 'light':
      result.colors = colors.map(c => adjustColorParams(c, 0.9, 1.2));
      break;
    case 'dark':
      result.colors = colors.map(c => adjustColorParams(c, 1.1, 0.7));
      break;
    case 'pastel':
      result.colors = colors.map(c => adjustColorParams(c, 0.6, 1.4));
      break;
    case 'neon':
      result.colors = colors.map(c => adjustColorParams(c, 1.5, 1.0)); // High saturation
      result.effects = 'glow';
      break;
    case 'minimal':
      // Limit to 2-3 colors
      if (rng) {
        const count = rng.int(2, 3);
        result.colors = rng.pickMultiple(colors, count);
      } else {
        result.colors = colors.slice(0, 3);
      }
      result.complexityModifier = 0.5; // Reduce complexity
      break;
  }

  return result;
}
