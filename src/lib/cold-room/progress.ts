// Scroll maths for the Process section. No libraries here, so the page can load
// this file first and fetch Three.js and Anime.js only when they are needed.

/**
 * How far through the section the visitor is, from 0 to 1.
 * `top` is the section's distance from the top of the screen: it starts at 0
 * when the section sticks and goes negative as they scroll.
 */
export function sectionProgress(top: number, height: number, viewport: number): number {
  const travel = height - viewport; // pixels scrolled while the section is held
  if (travel <= 0 || top >= 0) return 0;
  return Math.min(1, -top / travel);
}

/** Which step is showing: 0 Blueprint, 1 Build, 2 Run. A third of the scroll each. */
export function stepAt(progress: number): 0 | 1 | 2 {
  if (progress < 1 / 3) return 0;
  if (progress < 2 / 3) return 1;
  return 2;
}

/** Any screen size gets the 3D if it can draw it and the visitor hasn't asked for less. */
export function canRun3D(env: {
  reducedMotion: boolean;
  saveData: boolean;
  webgl2: boolean;
}): boolean {
  return !env.reducedMotion && !env.saveData && env.webgl2;
}
