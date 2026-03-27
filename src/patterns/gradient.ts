import { PatternGenerator, PatternOptions } from './types.js';
import { optNum } from '../utils/svg.js';

export const generateGradient: PatternGenerator = ({ width, height, colors, rng, complexity }) => {
  const type = rng.boolean(0.5) ? 'linearGradient' : 'radialGradient';
  const id = `grad-${rng.int(0, 100000)}`;
  
  const numStops = rng.int(2, Math.min(colors.length, Math.max(2, Math.floor(colors.length * complexity))));
  const selectedColors = rng.pickMultiple(colors, numStops);
  
  let defs = '';
  
  if (type === 'linearGradient') {
    const angle = rng.int(0, 360);
    // Simple angle implementation
    const x1 = rng.int(0, 100);
    const y1 = rng.int(0, 100);
    const x2 = rng.int(0, 100);
    const y2 = rng.int(0, 100);
    
    defs = `<linearGradient id="${id}" x1="${x1}%" y1="${y1}%" x2="${x2}%" y2="${y2}%">`;
  } else {
    const cx = rng.int(20, 80);
    const cy = rng.int(20, 80);
    const r = rng.int(50, 120);
    defs = `<radialGradient id="${id}" cx="${cx}%" cy="${cy}%" r="${r}%">`;
  }
  
  const step = 100 / (numStops - 1);
  selectedColors.forEach((color, i) => {
    const offset = Math.min(100, Math.max(0, (i * step) + rng.float(-10, 10)));
    defs += `<stop offset="${optNum(offset)}%" stop-color="${color}" />`;
  });
  
  defs += `</${type}>`;
  
  const paths = `<rect width="${width}" height="${height}" fill="url(#${id})" />`;
  
  return { paths, defs };
};
