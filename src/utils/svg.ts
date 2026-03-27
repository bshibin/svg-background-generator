// Round number to save bytes in SVG
export function optNum(num: number, decimals: number = 2): string {
  return Number(num.toFixed(decimals)).toString();
}

export function createSVG(width: number, height: number, children: string, defs: string = ''): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">${defs ? `<defs>${defs}</defs>` : ''}${children}</svg>`;
}
