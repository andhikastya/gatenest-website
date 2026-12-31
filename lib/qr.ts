/** QR dekoratif yang deterministik per seed (bukan QR asli yang bisa di-scan). */

export const QR_SIZE = 25;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Path modul QR (tanpa finder pattern) untuk satu seed. */
export function qrCells(seed: number): string {
  const n = QR_SIZE;
  const r = rng(seed);
  const inFinder = (x: number, y: number) =>
    (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9);
  let cells = "";
  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      if (!inFinder(x, y) && r() > 0.52) cells += `M${x} ${y}h1v1h-1z`;
    }
  }
  return cells;
}
