import { describe, it, expect } from 'vitest';
import { generateSVGBackground } from '../src/index.js';

describe('svg-background-generator', () => {
  const defaultColors = ['#ff0000', '#00ff00', '#0000ff'];

  it('should generate a valid SVG string', () => {
    const result = generateSVGBackground({ colors: defaultColors });
    expect(result).toMatch(/^<svg/);
    expect(result).toMatch(/<\/svg>$/);
    expect(result).toContain('viewBox="0 0 800 200"'); // defaults
  });

  it('should be deterministic when given a seed', () => {
    const result1 = generateSVGBackground({
      colors: defaultColors,
      seed: 'hello-world'
    });
    
    const result2 = generateSVGBackground({
      colors: defaultColors,
      seed: 'hello-world'
    });

    expect(result1).toBe(result2);
  });

  it('should generate different outputs for different seeds', () => {
    const result1 = generateSVGBackground({
      colors: defaultColors,
      seed: 'seed1'
    });
    
    const result2 = generateSVGBackground({
      colors: defaultColors,
      seed: 'seed2'
    });

    expect(result1).not.toBe(result2);
  });

  it('should support themes', () => {
    const result = generateSVGBackground({
      colors: defaultColors,
      theme: 'neon'
    });
    
    // neon theme might have glow effect applied
    // Either way it should still be a valid SVG
    expect(result).toMatch(/^<svg/);
  });
  
  it('should throw if fewer than 2 colors', () => {
    expect(() => generateSVGBackground({ colors: ['#000'] })).toThrow(/At least two colors/);
  });
});
