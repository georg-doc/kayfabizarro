// Some sheets have a deck-specific grid (Dungeon Crawler page 9 is 1x4).
// Keep a small horizontal seam overlap so card previews retain production bleed.
export const CARD_CROP_SEAM_OVERLAP = 0.035;

export function cardCropRect(width, height, cell, overlap = CARD_CROP_SEAM_OVERLAP, grid = { gridCols: 2, gridRows: 2 }) {
  const cols = grid.gridCols || 2;
  const rows = grid.gridRows || 2;
  const col = cell % cols;
  const row = Math.floor(cell / cols);
  const seam = Math.max(0, Math.round(width * overlap * 2 / cols));
  const sx = Math.max(0, Math.floor(width * col / cols) - (col ? seam : 0));
  const right = Math.min(width, Math.ceil(width * (col + 1) / cols) + (col < cols - 1 ? seam : 0));
  const sy = Math.floor(height * row / rows);
  const bottom = Math.floor(height * (row + 1) / rows);
  return { sx, sy, sw: right - sx, sh: bottom - sy };
}
