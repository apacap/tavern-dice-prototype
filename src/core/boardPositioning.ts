import type { DieVisual } from "./types";

export type BoardPositionOptions = {
  boardWidth: number;
  boardHeight: number;
  dieSize: number;
  padding: number;
  minimumDistance: number;
};

type Point = {
  x: number;
  y: number;
};

const DEFAULT_MAX_ATTEMPTS = 100;

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function distance(a: Point, b: Point): number {
  const dx = a.x - b.x;
  const dy = a.y - b.y;

  return Math.sqrt(dx * dx + dy * dy);
}

function createFallbackPosition(
  index: number,
  options: BoardPositionOptions
): Point {
  const spacing = options.dieSize + 12;
  const usableWidth = options.boardWidth - options.padding * 2;
  const itemsPerRow = Math.max(1, Math.floor(usableWidth / spacing));

  const row = Math.floor(index / itemsPerRow);
  const column = index % itemsPerRow;

  return {
    x: options.padding + column * spacing,
    y: options.padding + row * spacing,
  };
}

export function generateDieVisuals(
  dieIds: number[],
  options: BoardPositionOptions
): DieVisual[] {
  const visuals: DieVisual[] = [];

  const minX = options.padding;
  const maxX = options.boardWidth - options.dieSize - options.padding;
  const minY = options.padding;
  const maxY = options.boardHeight - options.dieSize - options.padding;

  for (let index = 0; index < dieIds.length; index += 1) {
    const dieId = dieIds[index];
    let placed = false;

    for (let attempt = 0; attempt < DEFAULT_MAX_ATTEMPTS; attempt += 1) {
      const x = randomBetween(minX, maxX);
      const y = randomBetween(minY, maxY);

      const tooClose = visuals.some((visual) => {
        return distance({ x, y }, visual) < options.minimumDistance;
      });

      if (!tooClose) {
        visuals.push({
          dieId,
          x,
          y,
          rotation: Math.floor(randomBetween(-35, 36)),
        });

        placed = true;
        break;
      }
    }

    if (!placed) {
      const fallback = createFallbackPosition(index, options);

      visuals.push({
        dieId,
        x: fallback.x,
        y: fallback.y,
        rotation: 0,
      });
    }
  }

  return visuals;
}