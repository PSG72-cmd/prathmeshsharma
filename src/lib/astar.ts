// Cells are numbered left to right, then top to bottom. Every move costs one.
export function astar(width: number, height: number, start: number, goal: number, walls: ReadonlySet<number>) {
  const frontier = new Set([start]);
  const explored: number[] = [];
  const cost = Array<number>(width * height).fill(Infinity);
  const parent: number[] = [];
  cost[start] = 0;

  // Manhattan distance never overestimates a route without diagonal moves.
  function score(cell: number) {
    const dx = Math.abs(cell % width - goal % width);
    const dy = Math.abs(Math.floor(cell / width) - Math.floor(goal / width));
    return cost[cell] + dx + dy;
  }

  while (frontier.size) {
    // A linear scan is enough for this small grid. Prefer a deeper path on ties.
    const current = Array.from(frontier).reduce((best, cell) => {
      const difference = score(cell) - score(best);
      return difference < 0 || (difference === 0 && cost[cell] > cost[best]) ? cell : best;
    });
    frontier.delete(current);
    explored.push(current);

    if (current === goal) {
      // Follow the best predecessor of each cell back to the start.
      const path = [];
      for (let cell = goal; cell !== start; cell = parent[cell]) path.push(cell);
      path.push(start);
      return { path: path.reverse(), explored };
    }

    const x = current % width;
    const y = Math.floor(current / width);
    for (const [nx, ny] of [[x + 1, y], [x, y + 1], [x - 1, y], [x, y - 1]]) {
      if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
      const next = ny * width + nx;
      if (walls.has(next) || cost[current] + 1 >= cost[next]) continue;
      cost[next] = cost[current] + 1;
      parent[next] = current;
      frontier.add(next);
    }
  }
  return { path: [], explored };
}
