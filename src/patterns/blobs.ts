import { PatternGenerator } from './types.js';
import { optNum } from '../utils/svg.js';

export const generateBlobs: PatternGenerator = ({ width, height, colors, rng, complexity }) => {
  let paths = '';
  const defs = '';
  
  // Background
  const bgColor = rng.pick(colors);
  paths += `<rect width="${width}" height="${height}" fill="${bgColor}" />`;
  
  const numBlobs = rng.int(3, Math.max(3, Math.floor(10 * complexity)));
  const availableColors = colors.filter(c => c !== bgColor);
  
  if (availableColors.length === 0) availableColors.push(bgColor);

  for (let i = 0; i < numBlobs; i++) {
    const cx = rng.float(0, width);
    const cy = rng.float(0, height);
    const r = rng.float(Math.min(width, height) * 0.1, Math.min(width, height) * 0.6);
    const color = rng.pick(availableColors);
    
    // Generate organic blob path using bezier curves
    const points = rng.int(4, 8);
    let d = '';
    
    for (let j = 0; j <= points; j++) {
      const angle = (j / points) * Math.PI * 2;
      const rad = r + rng.float(-r * 0.3, r * 0.3); // add randomness to radius
      
      const px = cx + Math.cos(angle) * rad;
      const py = cy + Math.sin(angle) * rad;
      
      if (j === 0) {
        d += `M ${optNum(px)} ${optNum(py)} `;
      } else {
        // Simple smoothing via Q or C could be used, for bytes we use smooth curves
        // Or simple L to keep it small, but Blobs implies curves.
        // We'll use a basic bezier curve approach
        const prevAngle = ((j - 1) / points) * Math.PI * 2;
        const cpAngle = prevAngle + (angle - prevAngle) / 2;
        const cpRad = rad + rng.float(0, r * 0.4);
        const cpx = cx + Math.cos(cpAngle) * cpRad;
        const cpy = cy + Math.sin(cpAngle) * cpRad;
        
        d += `Q ${optNum(cpx)} ${optNum(cpy)} ${optNum(px)} ${optNum(py)} `;
      }
    }
    
    const opacity = rng.float(0.4, 0.9);
    paths += `<path d="${d}Z" fill="${color}" opacity="${optNum(opacity)}" />`;
  }
  
  return { paths, defs };
};
