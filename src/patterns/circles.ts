import { PatternGenerator } from './types.js';
import { optNum } from '../utils/svg.js';

export const generateCircles: PatternGenerator = ({ width, height, colors, rng, complexity }) => {
  const bgColor = rng.pick(colors);
  let paths = `<rect width="${width}" height="${height}" fill="${bgColor}" />`;
  const defs = '';
  
  const numCircles = rng.int(5, Math.max(5, Math.floor(20 * complexity)));
  const availableColors = colors.filter(c => c !== bgColor);
  if (availableColors.length === 0) availableColors.push(bgColor);

  for (let i = 0; i < numCircles; i++) {
    const cx = rng.float(0, width);
    const cy = rng.float(0, height);
    const r = rng.float(Math.min(width, height) * 0.05, Math.min(width, height) * 0.4);
    const color = rng.pick(availableColors);
    const opacity = rng.float(0.1, 0.8);
    
    paths += `<circle cx="${optNum(cx)}" cy="${optNum(cy)}" r="${optNum(r)}" fill="${color}" opacity="${optNum(opacity)}" />`;
  }
  
  return { paths, defs };
};
