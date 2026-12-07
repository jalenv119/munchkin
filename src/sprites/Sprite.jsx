import { memo } from "react";
import { BASE_PALETTE, expandRows } from "./pixelArt.js";

// Turns one or more 16x16 pixel grids into a crisp SVG. Pixels of the same
// colour are merged into a single <path>, so each sprite is only a handful of
// DOM nodes no matter how detailed it is.
function buildPaths(layers, palette) {
  const grid = Array.from({ length: 16 }, () => Array(16).fill(null));
  for (const layer of layers) {
    if (!layer) continue;
    expandRows(layer).forEach((row, y) => {
      [...row].forEach((ch, x) => {
        if (ch !== ".") grid[y][x] = ch;
      });
    });
  }
  const byColor = new Map();
  grid.forEach((row, y) => row.forEach((ch, x) => {
    if (!ch) return;
    const color = palette[ch] ?? BASE_PALETTE[ch];
    if (!color) return;
    byColor.set(color, (byColor.get(color) || "") + `M${x} ${y}h1v1h-1z`);
  }));
  return [...byColor.entries()];
}

/**
 * Render a pixel sprite.
 * @param layers   sprite definitions drawn bottom-to-top
 * @param palette  colour overrides, e.g. a tint for slots "1" / "2" / "3"
 * @param src      optional image URL (drop-in art) that replaces the pixels
 */
function Sprite({ layers, palette = {}, size = 64, src, title, style }) {
  if (src) {
    return (
      <img
        src={src}
        alt={title || ""}
        width={size}
        height={size}
        style={{ imageRendering: "pixelated", objectFit: "contain", display: "block", ...style }}
      />
    );
  }
  const paths = buildPaths(layers, palette);
  return (
    <svg
      viewBox="0 0 16 16"
      width={size}
      height={size}
      shapeRendering="crispEdges"
      role="img"
      aria-label={title}
      style={{ display: "block", ...style }}
    >
      {title && <title>{title}</title>}
      {paths.map(([color, d]) => <path key={color} d={d} fill={color} />)}
    </svg>
  );
}

export default memo(Sprite);
