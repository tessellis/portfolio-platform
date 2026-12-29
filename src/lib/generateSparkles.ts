const MIN_COUNT = 4;
const MAX_COUNT = 70;
const MIN_GAP = 56; // px
const MAX_TRIES = 40;

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

export interface SparkleConfig {
  top: number;
  left: number;
  size: number;
  speed: number;
  delay: number;
  color: number;
}

/** An area of the page, in px, that sparkles shouldn't start on top of. */
export interface Box {
  top: number;
  bottom: number;
  left: number;
  right: number;
}

function startsOn(s: SparkleConfig, box: Box) {
  return (
    s.left < box.right &&
    s.left + s.size > box.left &&
    s.top < box.bottom &&
    s.top + s.size > box.top
  );
}

/**
 * Sparkles drift at different speeds as you scroll, so two that start apart can
 * still meet. They only stay clear if they're far apart sideways, or if one stays
 * above the other from the top of the page to the bottom.
 */
function staysClear(a: SparkleConfig, b: SparkleConfig, pageHeight: number) {
  if (Math.abs(a.left - b.left) >= MIN_GAP) return true;
  const gapAtTop = a.top - b.top;
  const gapAtBottom = gapAtTop + (a.speed - b.speed) * pageHeight;
  return (
    Math.abs(gapAtTop) >= MIN_GAP &&
    Math.abs(gapAtBottom) >= MIN_GAP &&
    gapAtTop > 0 === gapAtBottom > 0
  );
}

export function generateSparkles(
  width: number,
  height: number,
  areaPerSparkle: number,
  avoid: Box[] = [],
): SparkleConfig[] {
  const target = Math.round((width * height) / areaPerSparkle);
  const count = Math.min(MAX_COUNT, Math.max(MIN_COUNT, target));
  const sparkles: SparkleConfig[] = [];

  for (let i = 0; i < count; i++) {
    for (let attempt = 0; attempt < MAX_TRIES; attempt++) {
      const seed = i + 1 + attempt * 101;
      const candidate: SparkleConfig = {
        top: Math.round(((i + seededRandom(seed * 3.1) * 0.6) / count) * height),
        left: Math.round((0.04 + seededRandom(seed * 7.7) * 0.9) * width),
        size: Math.round(11 + seededRandom(seed * 2.3) * 13),
        speed: Number((0.1 + seededRandom(seed * 5.9) * 0.32).toFixed(2)),
        delay: Number((seededRandom(seed * 4.1) * 0.8).toFixed(2)),
        color: i % 6,
      };

      if (
        sparkles.every((other) => staysClear(candidate, other, height)) &&
        !avoid.some((box) => startsOn(candidate, box))
      ) {
        sparkles.push(candidate);
        break;
      }
    }
  }

  return sparkles;
}
