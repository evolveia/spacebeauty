export function parseObjectPosition(objectPosition: string): { x: number; y: number } {
  const parts = objectPosition.trim().split(/\s+/);
  const parsePart = (raw: string | undefined, fallback: number): number => {
    if (!raw) return fallback;
    const num = Number.parseFloat(raw.replace('%', ''));
    if (!Number.isFinite(num)) return fallback;
    return Math.max(0, Math.min(100, num));
  };
  return {
    x: parsePart(parts[0], 50),
    y: parsePart(parts[1], 50),
  };
}

/**
 * Computes a CSS transform (translate + scale) that centers the target focal
 * point (px%, py%) inside an overflow-hidden frame without ever exposing edges.
 */
export function computeCropTransform(objectPosition: string, scale = 1): string {
  if (scale <= 1) return 'translate3d(0%, 0%, 0) scale(1)';
  const { x, y } = parseObjectPosition(objectPosition);
  const maxShift = ((scale - 1) / 2) * 100;
  const desiredTx = (50 - x) * scale;
  const desiredTy = (50 - y) * scale;
  const tx = Math.max(-maxShift, Math.min(maxShift, desiredTx));
  const ty = Math.max(-maxShift, Math.min(maxShift, desiredTy));
  return `translate3d(${tx.toFixed(2)}%, ${ty.toFixed(2)}%, 0) scale(${scale})`;
}
