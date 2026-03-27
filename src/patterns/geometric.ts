import { PatternGenerator } from './types.js';
import { optNum } from '../utils/svg.js';

export const generateGeometric: PatternGenerator = ({ width, height, colors, rng, complexity }) => {
  const bgColor = rng.pick(colors);
  let paths = `<rect width="${width}" height="${height}" fill="${bgColor}" />`;
  const defs = '';
  
  const numShapes = rng.int(3, Math.max(3, Math.floor(15 * complexity)));
  const availableColors = colors.filter(c => c !== bgColor);
  if (availableColors.length === 0) availableColors.push(bgColor);

  for (let i = 0; i < numShapes; i++) {
    const color = rng.pick(availableColors);
    const opacity = rng.float(0.3, 0.9);
    const shapeType = rng.pick(['triangle', 'polygon', 'rect']);
    
    if (shapeType === 'rect') {
      const rx = rng.float(0, width);
      const ry = rng.float(0, height);
      const rw = rng.float(width * 0.1, width * 0.5);
      const rh = rng.float(height * 0.1, height * 0.5);
      const angle = rng.int(0, 180);
      
      paths += `<rect x="${optNum(rx)}" y="${optNum(ry)}" width="${optNum(rw)}" height="${optNum(rh)}" fill="${color}" opacity="${optNum(opacity)}" transform="rotate(${angle} ${optNum(rx + rw/2)} ${optNum(ry + rh/2)})" />`;
    } else {
      // Triangle or polygon
      const pointsCount = shapeType === 'triangle' ? 3 : rng.int(4, 6);
      const cx = rng.float(0, width);
      const cy = rng.float(0, height);
      const radius = rng.float(Math.min(width, height) * 0.1, Math.min(width, height) * 0.4);
      
      const pts: string[] = [];
      for (let p = 0; p < pointsCount; p++) {
        const angle = (p / pointsCount) * Math.PI * 2 + rng.float(0, 1);
        const r = radius * rng.float(0.8, 1.2);
        const px = cx + Math.cos(angle) * r;
        const py = cy + Math.sin(angle) * r;
        pts.push(`${optNum(px)},${optNum(py)}`);
      }
      
      paths += `<polygon points="${pts.join(' ')}" fill="${color}" opacity="${optNum(opacity)}" />`;
    }
  }
  
  return { paths, defs };
};
