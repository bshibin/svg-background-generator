import { RandomGenerator } from '../utils/random.js';
import { ProcessedTheme } from '../theme/applyTheme.js';

export interface PatternOptions {
  width: number;
  height: number;
  colors: string[];
  rng: RandomGenerator;
  themeConfig: ProcessedTheme;
  complexity: number;
}

export interface PatternResult {
  paths: string;
  defs: string;
}

export type PatternGenerator = (options: PatternOptions) => PatternResult;
