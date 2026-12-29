const STORAGE_KEY = 'introPlayed';

/** Runs before first paint, so a refresh never flashes the start of the intro. */
export const introScript = `try{if(sessionStorage.getItem('${STORAGE_KEY}'))document.documentElement.dataset.intro='done'}catch(e){}`;

/** True once the intro has played in this visit. Also flags <html> so the CSS can skip it. */
export function shouldSkipIntro(): boolean {
  try {
    if (sessionStorage.getItem(STORAGE_KEY)) {
      document.documentElement.dataset.intro = 'done';
    }
  } catch {
    // Storage is blocked: play the intro as normal.
  }
  return document.documentElement.dataset.intro === 'done';
}

export function markIntroPlayed() {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true');
  } catch {
    // Storage is blocked: the intro will just play again next time.
  }
}
