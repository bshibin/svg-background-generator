import { RandomGenerator } from './utils/random.js';
import { applyTheme, ThemeMode } from './theme/applyTheme.js';
import { PatternGenerator, PatternOptions } from './patterns/types.js';
import { generateGradient } from './patterns/gradient.js';
import { generateBlobs } from './patterns/blobs.js';
import { generateStripes } from './patterns/stripes.js';
import { generateCircles } from './patterns/circles.js';
import { generateGeometric } from './patterns/geometric.js';
import { scoreSVG } from './scoring/scorer.js';
import { createSVG } from './utils/svg.js';

export { ThemeMode };

export interface GenerateOptions {
  colors: string[];
  width?: number;
  height?: number;
  seed?: string;
  theme?: ThemeMode;
  complexity?: number;
}

const generators: PatternGenerator[] = [
  generateGradient,
  generateBlobs,
  generateStripes,
  generateCircles,
  generateGeometric,
];

export function generateSVGBackground(options: GenerateOptions): string {
  const { colors, width = 800, height = 200, seed, theme, complexity = 0.5 } = options;

  if (!colors || colors.length < 2) {
    throw new Error('At least two colors must be provided in the palette.');
  }

  // Use provided seed or generate a random one if not in deterministic mode
  const actualSeed = seed ?? Math.random().toString(36).substring(2, 10);
  const rng = new RandomGenerator(actualSeed);

  // Apply Theme Transformations
  const processedTheme = applyTheme(colors, theme, rng);
  const baseColors = processedTheme.colors;
  
  // Complexity Modifier from Theme
  const effectiveComplexity = Math.max(0, Math.min(1, complexity * processedTheme.complexityModifier));

  const candidatesCount = 4;
  let bestScore = -1;
  let bestSVG = '';

  for (let i = 0; i < candidatesCount; i++) {
    // We advance the RNG significantly to ensure different candidates have different outcomes
    const candidateRng = new RandomGenerator(actualSeed + `_cand_${i}`);
    
    // Pick randomly 1 or 2 pattern generators to mix
    const useMulti = candidateRng.boolean(effectiveComplexity > 0.5 ? 0.3 : 0.1);
    const gens = candidateRng.pickMultiple(generators, useMulti ? 2 : 1);

    let candidatePaths = '';
    let candidateDefs = '';

    const po: PatternOptions = {
      width,
      height,
      colors: baseColors,
      rng: candidateRng,
      themeConfig: processedTheme,
      complexity: effectiveComplexity
    };

    gens.forEach(gen => {
      const res = gen(po);
      candidatePaths += res.paths;
      candidateDefs += res.defs;
    });
    
    // Pre-build SVG for scoring
    const fullSVG = createSVG(width, height, candidatePaths, candidateDefs);
    
    // Score
    const scoreData = scoreSVG(fullSVG, baseColors);

    if (scoreData.finalScore > bestScore) {
      bestScore = scoreData.finalScore;
      
      // Optimization pass before saving best SVG
      let optimizedPaths = candidatePaths.replace(/>\s+</g, '><').trim();
      let optimizedDefs = candidateDefs.replace(/>\s+</g, '><').trim();
      
      if (processedTheme.effects === 'glow') {
        const glowId = `glow-${candidateRng.int(0, 100)}`;
        optimizedDefs += `<filter id="${glowId}"><feGaussianBlur stdDeviation="3" result="coloredBlur"/><feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
        // Simple trick: wrap everything in a group with the glow filter
        optimizedPaths = `<g filter="url(#${glowId})">${optimizedPaths}</g>`;
      }
      
      bestSVG = createSVG(width, height, optimizedPaths, optimizedDefs);
    }
  }

  return bestSVG;
}
