import { PatternGenerator } from './types.js';
import { optNum } from '../utils/svg.js';

export const generateStripes: PatternGenerator = ({ width, height, colors, rng, complexity }) => {
  const bgColor = rng.pick(colors);
  let paths = `<rect width="${width}" height="${height}" fill="${bgColor}" />`;
  let defs = '';
  
  const id = `stripes-${rng.int(0, 100000)}`;
  const angle = rng.int(0, 180);
  const size = rng.int(20, Math.max(20, Math.floor(100 / complexity))); // inverse relation
  
  const stripeColor = rng.pick(colors.filter(c => c !== bgColor) || [bgColor]);
  
  defs += `
    <pattern id="${id}" patternUnits="userSpaceOnUse" width="${size}" height="${size}" patternTransform="rotate(${angle})">
      <rect width="${optNum(size / 2)}" height="${size}" fill="${stripeColor}" opacity="${optNum(rng.float(0.5, 1))}" />
    </pattern>
  `;
  
  paths += `<rect width="${width}" height="${height}" fill="url(#${id})" />`;
  
  return { paths, defs };
};
