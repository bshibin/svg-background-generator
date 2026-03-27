# SVG Background Generator

A lightweight, deterministic SVG background generator built in TypeScript. Create unique, high-quality backgrounds from a color palette—perfect for web apps, placeholders, or design assets.

## Features

- **No Dependencies** – Completely self-contained; no extra libraries required.  
- **Deterministic Output** – Provide a `seed` to get the same SVG every time.  
- **Built-in Themes** – Choose from `light`, `dark`, `pastel`, `neon`, or `minimal`.  
- **Variety of Patterns** – Includes gradients, shapes, blobs, stripes, and circles.  
- **Smart Selection** – Automatically scores multiple candidates for density, overlap, and contrast, returning the highest-quality SVG.  

## Installation

```bash
npm install svg-background-generator

## Usage

import { generateSVGBackground } from 'svg-background-generator';

const svgString = generateSVGBackground({
  colors: ['#2b2d42', '#8d99ae', '#edf2f4', '#ef233c', '#d90429'],
  width: 1200,          // default: 800
  height: 400,          // default: 200
  seed: 'hello-world',  // optional, for deterministic results
  theme: 'neon',        // optional: 'light' | 'dark' | 'pastel' | 'neon' | 'minimal'
  complexity: 0.8       // optional, 0.0-1.0 controls density
});

// Use it as a background in HTML or React
document.body.style.backgroundImage = `url('data:image/svg+xml;utf8,${encodeURIComponent(svgString)}')`;

## API

### \`generateSVGBackground(options: GenerateOptions): string\`

| Option | Type | Required | Description |
|--------|------|----------|-------------|
| \`colors\` | \`string[]\` | Yes | Array of Hex color strings (e.g. \`#FF0000\`). Min 2 colors. |
| \`width\` | \`number\` | No | Viewbox width. Default: \`800\` |
| \`height\` | \`number\` | No | Viewbox height. Default: \`200\` |
| \`seed\` | \`string\` | No | Optional string for deterministic PRNG. |
| \`theme\` | \`ThemeMode\` | No | Applies color/style transformations. |
| \`complexity\` | \`number\`| No | Float \`0.0\`-\`1.0\` adjusting the number of elements rendered. Default: \`0.5\` |

### Themes (\`ThemeMode\`)
- **\`light\`**: Brighter, slightly desaturated colors.
- **\`dark\`**: Darker palette with strong contrast.
- **\`pastel\`**: Soft, muted tones.
- **\`neon\`**: Highly saturated with glow effects.
- **\`minimal\`**: Simple, limited palette with fewer shapes.

## License
MIT
