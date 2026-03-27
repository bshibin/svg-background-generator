export class RandomGenerator {
  private seed: number;

  constructor(seedString: string) {
    this.seed = this.xmur3(seedString);
  }

  // xmur3 hash for seed generation from string
  private xmur3(str: string): number {
    let h = 1779033703 ^ str.length;
    for (let i = 0; i < str.length; i++) {
      h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
      h = h << 13 | h >>> 19;
    }
    h = Math.imul(h ^ h >>> 16, 2246822507);
    h = Math.imul(h ^ h >>> 13, 3266489909);
    return (h ^= h >>> 16) >>> 0;
  }



  // Mulberry32 PRNG
  private nextFloat(): number {
    let t = this.seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  public float(min: number = 0, max: number = 1): number {
    return min + (max - min) * this.nextFloat();
  }

  public int(min: number, max: number): number {
    return Math.floor(this.float(min, max + 1));
  }

  public pick<T>(arr: T[]): T {
    return arr[this.int(0, arr.length - 1)];
  }

  public pickMultiple<T>(arr: T[], count: number): T[] {
    const shuffled = this.shuffle([...arr]);
    return shuffled.slice(0, Math.min(count, arr.length));
  }

  public shuffle<T>(arr: T[]): T[] {
    const result = [...arr];
    for (let i = result.length - 1; i > 0; i--) {
      const j = this.int(0, i);
      [result[i], result[j]] = [result[j], result[i]];
    }
    return result;
  }

  public boolean(probability: number = 0.5): boolean {
    return this.nextFloat() < probability;
  }
}
