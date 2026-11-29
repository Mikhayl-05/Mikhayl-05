import { useEffect, useMemo, useState } from 'react';

const COLS = 32;
const ROWS = 7;

// Deterministic initial grid inspired by GitHub contribution activity
function createInitialGrid(): number[][] {
  const grid: number[][] = [];
  for (let r = 0; r < ROWS; r++) {
    const row: number[] = [];
    for (let c = 0; c < COLS; c++) {
      const seed = (r * 37 + c * 17 + r * c) % 11;
      const level = seed < 4 ? 0 : seed < 7 ? 1 : seed < 9 ? 2 : 3;
      row.push(level);
    }
    grid.push(row);
  }
  return grid;
}

const SNAKE_PATH: [number, number][] = (() => {
  const path: [number, number][] = [];
  for (let c = 0; c < COLS; c++) {
    if (c % 2 === 0) {
      for (let r = 0; r < ROWS; r++) path.push([r, c]);
    } else {
      for (let r = ROWS - 1; r >= 0; r--) path.push([r, c]);
    }
  }
  return path;
})();

const LEVEL_COLORS = [
  'bg-[#191F4C]/90 border-[#2A4C6A]/40',
  'bg-[#2A4C6A] border-[#367DA7]/40',
  'bg-[#367DA7] border-[#42D1E5]/40',
  'bg-[#42D1E5]/80 border-[#42D1E5]',
];

export function ContributionSnake() {
  const [remoteError, setRemoteError] = useState(false);
  const [step, setStep] = useState(0);
  const baseGrid = useMemo(() => createInitialGrid(), []);

  useEffect(() => {
    const timer = setInterval(() => {
      setStep((prev) => (prev + 1) % SNAKE_PATH.length);
    }, 110);
    return () => clearInterval(timer);
  }, []);

  const snakeSegments = useMemo(() => {
    const map = new Map<string, number>();
    const length = 6;
    for (let i = 0; i < length; i++) {
      const idx = (step - i + SNAKE_PATH.length) % SNAKE_PATH.length;
      const [r, c] = SNAKE_PATH[idx];
      map.set(`${r}-${c}`, i);
    }
    return map;
  }, [step]);

  return (
    <div className="rounded-xl border border-[#367DA7]/30 bg-[#191F4C]/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="font-mono-space text-xs tracking-wider text-[#42D1E5] uppercase">
          GitHub Contribution Snake
        </span>
        <span className="text-xs text-[#DED2D6]/70">
          Workflow: <code className="text-[#B7A762]">Platane/snk/svg-only@v3</code>
        </span>
      </div>

      {!remoteError ? (
        <img
          src="https://raw.githubusercontent.com/Mikhayl-05/Mikhayl-05/output/github-contribution-grid-snake.svg"
          alt="GitHub contribution snake"
          className="w-full rounded-lg"
          onError={() => setRemoteError(true)}
        />
      ) : (
        <div
          className="overflow-x-auto py-1"
          aria-label="Contribution grid snake preview"
        >
          <div className="inline-grid grid-flow-col grid-rows-7 gap-1.5">
            {Array.from({ length: COLS }).map((_, c) =>
              Array.from({ length: ROWS }).map((__, r) => {
                const segIdx = snakeSegments.get(`${r}-${c}`);
                const eaten =
                  ((c * ROWS + (c % 2 === 0 ? r : ROWS - 1 - r)) < step &&
                    segIdx === undefined);
                const level = eaten ? 0 : baseGrid[r][c];

                let cellClass = LEVEL_COLORS[level];
                if (segIdx === 0) {
                  cellClass = 'bg-[#B0214F] border-[#42D1E5] shadow-[0_0_8px_#B0214F]';
                } else if (segIdx !== undefined) {
                  cellClass = 'bg-[#42D1E5] border-white/60';
                }

                return (
                  <div
                    key={`${r}-${c}`}
                    className={`h-3 w-3 rounded-[3px] border transition-colors duration-150 sm:h-3.5 sm:w-3.5 ${cellClass}`}
                  />
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
